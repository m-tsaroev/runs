import type { Run, RunAgent } from '@runforge/types'

type Variants<T> = readonly [T, T, ...T[]]
type Outcome = { log: string; result: string }

type AgentMessages = {
	queued: Variants<string>
	running: readonly [Variants<string>, Variants<string>, Variants<string>]
	succeeded: Variants<Outcome>
	failed: Variants<Outcome>
}

const messages: Record<RunAgent, (run: Run) => AgentMessages> = {
	Codex: ({ repository, branch }) => ({
		queued: [
			`Waiting for a worker to check out ${repository} at ${branch}.`,
			`Queued to inspect ${branch}. The workspace will open when a worker is available.`,
		],
		running: [
			[
				`Reading the diff on ${branch} to find the entry point for this change.`,
				`Looking for repository guidance and nearby tests in ${repository}.`,
			],
			[
				'Keeping the patch local and matching the conventions in the adjacent code.',
				'Reusing the existing helper and adding coverage for the affected caller.',
			],
			[
				'Running the focused tests and checking the diff for unrelated edits.',
				'Type-checking the edited code and verifying the original failure case.',
			],
		],
		succeeded: [
			{
				log: 'The focused tests passed, including the new regression case.',
				result: `Implemented the targeted change on ${branch} and added a regression test that exercises the affected path.`,
			},
			{
				log: 'Type-check and targeted verification passed. The diff is ready for review.',
				result: `Updated the affected code in ${repository} and verified the existing callers still work.`,
			},
		],
		failed: [
			{
				log: 'The regression test still fails when the input is empty.',
				result: `The patch on ${branch} handles the primary case, but empty input still reproduces the failure.`,
			},
			{
				log: 'The affected module builds, but its integration test cannot load a workspace fixture.',
				result: `Verification is blocked in ${repository} until the missing integration fixture is restored.`,
			},
		],
	}),
	Claude: ({ name, repository, branch }) => ({
		queued: [
			`Waiting to review the task for ${name} once a workspace is available.`,
			`The review of ${branch} is queued. Waiting for the checkout to start.`,
		],
		running: [
			[
				`Tracing the affected call path in ${repository} before making changes.`,
				`Reviewing the current behavior on ${branch} and identifying its edge cases.`,
			],
			[
				'Updating the narrowest part of the implementation that explains the observed behavior.',
				'Preserving the existing call contract while addressing the failing case.',
			],
			[
				'Comparing the success and failure paths with the expectations in the existing tests.',
				'Running the adjacent tests to look for changes in behavior at the boundary.',
			],
		],
		succeeded: [
			{
				log: 'Both the original scenario and the edge-case test now pass.',
				result: `Addressed the edge case in ${name} while preserving the behavior covered by the existing tests.`,
			},
			{
				log: 'The behavior is consistent across the reviewed callers and the focused suite passes.',
				result: `Completed the change on ${branch} with coverage for the normal path and the error path.`,
			},
		],
		failed: [
			{
				log: 'One caller still depends on the previous behavior. Its compatibility test failed.',
				result: `The change in ${repository} needs a compatibility adjustment before it can be verified across callers.`,
			},
			{
				log: 'The targeted suite stops during setup because a test fixture no longer matches the input contract.',
				result: `Could not verify the work on ${branch}. The fixture needs to be brought in line with the current contract.`,
			},
		],
	}),
	Grok: ({ repository, branch }) => ({
		queued: [
			`Queued to reproduce the issue in ${repository}. Waiting for a runner.`,
			`Waiting for an open slot to run the tests on ${branch}.`,
		],
		running: [
			[
				`Looking for the smallest test that reproduces the problem on ${branch}.`,
				`Reproducing the issue in ${repository} with a minimal input.`,
			],
			[
				'The failure points to one boundary check. Updating that path and keeping the diff small.',
				'Adding a focused regression test around the code that handles unexpected input.',
			],
			[
				'Rerunning the repro first, then checking nearby cases for regressions.',
				'Testing the empty input and reset paths before calling the change complete.',
			],
		],
		succeeded: [
			{
				log: 'The repro is green and the nearby cases still pass.',
				result: `Fixed the reproduced failure on ${branch}. The focused regression test now passes.`,
			},
			{
				log: 'The targeted tests pass for both the normal input and the boundary case.',
				result: `Updated the input handling in ${repository} and verified the fix against the original repro.`,
			},
		],
		failed: [
			{
				log: 'The repro is smaller now, but the boundary case still fails.',
				result: `Isolated the failing input on ${branch}. It still reaches the wrong branch in the implementation.`,
			},
			{
				log: 'The primary test is green, but resetting the state still breaks the next operation.',
				result: `Found a second failure in ${repository} that occurs after reset. The change needs another pass.`,
			},
		],
	}),
	Gemini: ({ name, repository, branch }) => ({
		queued: [
			`Waiting for a workspace to load ${repository} and its validation scripts.`,
			`The task for ${name} is queued. Waiting to inspect ${branch}.`,
		],
		running: [
			[
				`Mapping the modules and checking the repository scripts in ${repository}.`,
				`Reviewing the branch diff and tracing the affected flow in ${name}.`,
			],
			[
				'Applying the change at the shared entry point and checking that consumers use it consistently.',
				'Updating the implementation and adding a targeted check in the existing test suite.',
			],
			[
				'Running the build and checking the changed flow with representative inputs.',
				'Verifying the expected output and reviewing the diff for configuration changes.',
			],
		],
		succeeded: [
			{
				log: 'The build completed and the changed flow produced the expected output.',
				result: `Completed the update on ${branch} and verified it with the repository build and focused tests.`,
			},
			{
				log: 'Representative inputs passed validation and the existing test suite remained green.',
				result: `Verified the updated flow in ${name} and added coverage for the changed behavior.`,
			},
		],
		failed: [
			{
				log: 'The focused checks passed, but the full build reported a configuration error.',
				result: `The code changes for ${name} passed focused checks. Full validation is blocked by the build configuration.`,
			},
			{
				log: 'The build completed, but one representative input produced different output than expected.',
				result: `Validation on ${branch} found an output mismatch that still needs to be resolved.`,
			},
		],
	}),
}

function pick<T>(variants: Variants<T>): T {
	return variants[Math.floor(Math.random() * variants.length)]
}

export function getProgressLogs(
	run: Run,
	status: 'queued' | 'running',
): string[] {
	const { queued, running } = messages[run.agent](run)
	return status === 'queued'
		? [pick(queued)]
		: running.map((variants) => pick(variants))
}

export function getOutcome(run: Run, status: 'succeeded' | 'failed'): Outcome {
	return pick(messages[run.agent](run)[status])
}
