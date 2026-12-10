https://github.com/hasith-create/ACM_WEBTASKS_G.Vijay_Hasith/blob/5b658f9651ef76b04df721648af6664b95408c4b/Task1/Screenshot%20From%202026-12-09%2023-26-50.png
https://github.com/hasith-create/ACM_WEBTASKS_G.Vijay_Hasith/blob/9c38ad6c6e57891796ed29860efe4fca4a5df4a9/Task1/Screenshot%20From%202026-12-09%2023-27-13.png
https://github.com/hasith-create/ACM_WEBTASKS_G.Vijay_Hasith/blob/9c38ad6c6e57891796ed29860efe4fca4a5df4a9/Task1/Screenshot%20From%202026-12-09%2023-27-24.png
https://github.com/hasith-create/ACM_WEBTASKS_G.Vijay_Hasith/blob/438d920e218ecd9ea365c4920d4749ebf5e03eea/Task1/Screenshot%20From%202026-12-09%2023-27-39.png

These are the images of my progress in the learning platform above and here is a summary of my learning in git hub-

1) Git Basics

1. To create a repository, we create a directory using mkdir.
2. Then we use git init to make it into a git repository.
3. We later use git add . to stage our changes and choose which ones to implement.
4. We use git commit -m "message" to store our changes, and these are stored in the computer with the help of a unique code.
5. With git push, we upload our changes to GitHub so that others can view them.
6. We also have git status, which checks the status of our files:
	1. Changes staged: Ready to commit.
	2. Changes not staged: Modified files Git is tracking, but not yet added.
	3. Untracked files: Files Git sees, but ignores until you add them.

2) Git Branches and Merging


i) Branches

A branch is one part where we can focus in a repository.
• Simple branch creation: git branch feature/login
• Restoring or switching files/branches: git checkout
• Create and switch branch: git checkout -b <branch-name>

ii) Merging Branches

In merging branches, we have two types: one is Fast-forward merge and the other is a 3-way merge.
• Fast-forward merge: In two branches, one branch has no new commits + branch with commits = branch with commits.
• 3-way merge: It uses 3 components (recent commit of the first branch + second branch + common ancestor) and combines the three together.
• Merging branch command: git merge <branch-name> (after switching to the target branch with git checkout)

iii) Merge Conflicts

Merge conflicts happen because changes affect the same part of a file across git branches in a repository. Git goes through the edited files and marks them:
• <<<<<<< HEAD and ======= is YOUR current version.
• The section between ======= and >>>>>>> feature/x is the INCOMING version from the other branch.
To resolve the conflict:
1. Run git status.
2. Open required files using an editor.
3. Make necessary changes (you can either keep one of them or both).
4. Remove the markers (<<<<<<<, =======, >>>>>>>).
5. git add and git commit to save the file.

iv) Naming Branches

Naming branches is necessary as it helps in managing those branches:
1. There are different keywords for branches based upon their use:
	• fix/ or bugfix/ for bugs
	• hotfix/ for urgent production issues
	• release/ for release preparation
	• chore/ for maintenance
	• docs/ for documentation-only changes
	• test/ for adding tests
2. You can keep simple prefixes as they are easy to use:
	• Be specific: "feature/upload"
	• Include ticket numbers when relevant
	• We use mainly the git checkout -b command for these tasks as they give us a detailed description of them.

3) Remote Repositories


i) Overview

It is our repository hosted in an online server where the team can collaborate with each other.
• Command: git remote
• Many repositories have origin as their default remote, and remote tracking helps us to track what changes have occurred to the local repositories.

ii) Cloning

Cloning is used when we get the repository on the server into our system where we can edit it without creating any problems to the server. It also initializes and configures the origin.
• Standard clone: git clone "Placeholder link"
• Clone a specific branch: git clone -b <branch-name> "Placeholder link"
• Clone the latest snapshot: git clone --depth 1 "Placeholder link"

iii) Git PUSH

For uploading changes, we use git push. It only takes the commits which are not there in the current remote repository.
• You can set upstream, and after setting it, you don't need to set it again after using git push (it only needs to be used once): git push -u origin main
• Subsequent pushes: git push origin main (or simply git push)

iv) Git PULL

Used to download files and merge with existing ones. It happens in two phases:
• Phase 1: It only fetches updates and does not modify the local repository.
• Phase 2: It merges with local files (may cause merge conflicts).
• Main Command: git pull
• Rebase command: git pull --rebase (we can use rebase only on unpushed/updated remote branch commits).
• Difference between git fetch and git pull: git fetch is Phase 1 of git pull.

v) Tracking Upstream Branches

It is used to track local files and the origin which is in the online server. It is used to link the local files to the origin so we can use commands without needing to always mention the URL of the origin.
• Main command (push and set upstream): git push -u origin <branch-name>
• Set upstream for an existing branch: git branch -u origin/<branch-name>
• Check local and upstream tracking status: git branch -vv

vi) Managing Multiple Remotes

We use forking to manage multiple repositories. We have 3 repositories: the forked copy, the origin (original repository), and the local one in our PC.
1. For forking, we click the Fork button to get a copy of the repository and clone it later.
2. We link the original repository as upstream so that for updating the fork, we fetch it, merge with local files, and push to our origin.
• Main git command (set original repo as upstream): git remote add upstream "Placeholder link"

4) GitHub Fundamentals

• Git vs. GitHub: Git is a free, open-source software present in all computers, whereas GitHub is the cloud platform where users can upload code, contribute to open source, and collaborate on code together.
• Creating a GitHub Repository: To create a GitHub repository, we need to either make it an empty repository and then link it to our local repo, or we can automatically include a README.md, a .gitignore, and a license. Locally, we use mkdir to create a folder and git init to make it into a repository, and .gitignore helps to ignore unnecessary folders.

Forking vs. Cloning

Cloning directly installs the repository's folders into the local system, whereas forking allows you to create a separate copy of it online in your account and clone it. Forking is useful for open-source projects, as cloning directly may face restrictions for contributing in open source:
1. Click the Fork button.
2. Clone your fork and set the original repo as the upstream remote.
3. Select a descriptive branch and make your changes and commits.
4. Push your branch to your fork (origin).
5. Click "Compare & pull request" on GitHub to propose the change.

Pull Requests

It is used to suggest changes to code and modify the code:
• Pull updates (git pull), write clear git commit messages to tell what changes are advisable, and push it to the origin.
• It is used to propose changes and do a structured review before publishing.

GitHub Issues and Projects

Used to track bugs and errors so the team can clearly view which issues to resolve. There are two ways these issues are tracked/fixed:
1. There are tickets which have unique IDs, and these unique IDs are named with specific issues so the team can identify and solve them.
2. There is a Kanban board in GitHub Projects where we can move the cards and view the progress and review it for the team (Backlog -> In Progress -> In Review -> Done).
• Closing an issue via commit: git commit -m "Fix empty input crash, closes #42"
• List all open issues (GitHub CLI): gh issue list

GitHub Pages & GitHub Actions

• GitHub Pages: Used to publish static websites with the format of HTML, CSS, and JavaScript. It is also used for deploying React/Vue/Next.js apps where we automate deployment by installing dependencies, running build, and deploying the dist/ or out/ folder to GitHub Pages.
• GitHub Actions: Written in YAML format where they plan and execute automation, which includes installing dependencies and executing tests/builds (which comes into the CI section).

Code Review

It is important as feedback improves code in GitHub:
• Users use Pull Requests for code review, and the suggestions are supposed to be short, respectful, and meaningful.
• PRs are raised to give advice too; reviewers use PR comments and review approvals (alongside clear commit messages) to send feedback and approve them.
• Be specific on your feedback and keep your messages concise.
 
