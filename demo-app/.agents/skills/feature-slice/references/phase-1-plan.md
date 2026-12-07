# Phase 1. Plan and scope

Do not edit code in this phase.

1. Read the project manifest (`project.manifest.json` in the project, or the
   matching `.manifest.json` file under `lab/manifests/`) to check the
   framework and test commands.
2. Read only the 2 to 3 files directly affected by the task.
3. Write a short plan of at most 10 lines listing which files will change,
   what data model or API contract is being added, and which edge cases need
   to be handled.
4. STOP and wait for the user to approve the plan before moving to Phase 2.
5. Once the user has approved the plan, create `.build-state/<build-id>.json`
   with `"completedPhases": [1]` and a short summary in `"approvedPlan"`.
