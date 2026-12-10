https://github.com/hasith-create/ACM_WEBTASKS_G.Vijay_Hasith/blob/5b658f9651ef76b04df721648af6664b95408c4b/Task1/Screenshot%20From%202026-12-09%2023-26-50.png
https://github.com/hasith-create/ACM_WEBTASKS_G.Vijay_Hasith/blob/9c38ad6c6e57891796ed29860efe4fca4a5df4a9/Task1/Screenshot%20From%202026-12-09%2023-27-13.png
https://github.com/hasith-create/ACM_WEBTASKS_G.Vijay_Hasith/blob/9c38ad6c6e57891796ed29860efe4fca4a5df4a9/Task1/Screenshot%20From%202026-12-09%2023-27-24.png
https://github.com/hasith-create/ACM_WEBTASKS_G.Vijay_Hasith/blob/438d920e218ecd9ea365c4920d4749ebf5e03eea/Task1/Screenshot%20From%202026-12-09%2023-27-39.png

These are the images of my progress in the learning platform above and here is a summary of my learning in git hub-
1)Git Basics
1)to create a repository we create a directory using mkdir 
2)then we use git init to make it into a git repository
3)we later use git add . to store our changes and choose which ones to implement
and we use git add . to store the changes and git commit -m "message" to commit our changes and finally use git push command to 
publish it in our git page
4) we use git commit to store our changes and these are stored in the computer with help of unique code
5)With git push we upload our our changes to github so that others can view it
6)We also have git status which checks the status of our commits 1) Changes staged  ready to commit. 2) Changes not staged  modified files Git is tracking but not yet added. 3) Untracked files  files Git sees but ignores until you add them.


2)Git Branches and Merging
i)A branch acts like a pointer which lets you to focus in isolation with specific commits of the project and merge with the existing file later
command-We use a command called git branch for this

ii)for creating branches we use simple names for them as it can be used easily and the command is
command-git branch feature/login
For switching between branches,restoring files we use the git checkout command it is available in latest git versions
We can although use git switch-c for the same purpose as both of them create and switch to that file
git checkout -b can also be used

iii)In merging branches we have two types one is Fastforward merge the other is a 3 way merge.
FF merge-In two branches if one branch has no new commits and the other one has commits it simply moves the pointer to the other branch
3 way merge-It uses 3 components the recent commit of the first branch and second branch and a common branch and combines the three together
to go into the merging branch-git checkout main
to merge feature with current branch git merge feature

iv)Merge conflicts mainly occur due to modification of a specific part in commit simultaneously git does not know which change to keep hence merge conflicts occur
git goes through the edited files "<<<<<<< HEAD" and "=======" is YOUR current version. The section between "=======" and ">>>>>>> feature/x" is the INCOMING version from the other branch.
To resolve the conflict run git status 
1)open required files using an editor
3)make necessary changes you can either keep one of them or both
4)remove the markers
5)git add and git commit to save the file


v)Naming branches is necessary as it helps in managing those branches
1)there re different keywords for branches based upon the use 
 fix/ or bugfix/ for bugs, hotfix/ for urgent production issues, release/ for release preparation, chore/ for maintenance and tooling, docs/ for documentation-only changes, test/ for test additions
 2)You can keep simple prefixes as they are easy to use
 be specific: "feature/user-profile-avatar-upload" beats "feature/upload". Include ticket numbers when relevant: "feature/JIRA-420-password-reset
 We use mainly git checkout-b command for these tasks as they give us a detailed description on them
 
 
