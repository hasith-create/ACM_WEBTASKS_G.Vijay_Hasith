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
   6)We also have git status which checks the status of our commits 1) Changes staged  ready to commit. 2) Changes not staged  modified files Git is tracking but not yet added. 3) Untracked      files  files Git sees but ignores until you add them.


2)Git Branches and Merging
    i)A branch is one part where we can focus in repository
    ii)Simple branch names
    command-git branch feature/login
    git checkout-restoring or switching files
    switching branch-git checkout-b

   iii)In merging branches we have two types one is Fastforward merge the other is a 3 way merge.
     FF merge-In two branches  one branch has no new commits + branch with commits= branch with commits
      3 way merge-It uses 3 components  recent commit of the first branch + second branch + common branch and combines the three together= merging branch-
   command git checkout 

iv)Merge conflicts happen because changes affect same part of git branch of repository
git goes through the edited files
it marks "<<<<<<< HEAD" and "=======" is YOUR current version. The section between "=======" and ">>>>>>> feature/x" is the INCOMING version from the other branch.
To resolve the conflict run git status 
1)open required files using an editor
3)make necessary changes you can either keep one of them or both
4)remove the markers
5)git add and git commit to save the file


v)Naming branches is necessary as it helps in managing those branches
1)there are different keywords for branches based upon the use 
 fix/ or bugfix/ for bugs, hotfix/ for urgent production issues, release/ for release preparation, chore/ for maintenance , docs/ for documentation-only changes, test/ for the additions
 2)You can keep simple prefixes as they are easy to use
 be specific: "feature/upload".for feature
 Include ticket numbers when relevant
 We use mainly git checkout-b command for these tasks as they give us a detailed description on them

 3)Remote repositories
 i)It is our repository hosted in an online repository where the team can collaborate with each other
 command- git remote
 ii)Many repositories have origin as their default remote and remote tracking helps us to track what changes have occured to the local
 repositories
 Cloning
 i)Cloning is used when we get the repository on the server into our system where we ca edit it without creating any problems to the server it also initializes git and configures the origin
 ii)there are also options where we can clone a specific branch of a repository and also the latest  snapshot of a repository
 command-git clone "Placeholder link"(for cloning)
 git clone --branch"Placeholder link"
 git clone --depth1"Placeholder link"
 Git PUSH
 For uploading changes we use git push it only takes the commits which are not there in the current repository
 You can set upstream and after setting it you don't need it to det again after using git push
 It can only be used once
 git push origin-main
 git push -u origin main
 GIT PULL 
 Used to download files and merge with existing ones
 It happens in two phases 
 Phase 1-It only modifies origin and does not damage the local repository
 Phase 2-It merges with local file may cause merge conflicts
 Main Command-
 git pull
 git pull --rebase
 we can use rebase only on updated remote branch
 The difference between git fetch and git pull is that fetch is the phase 1 of git pull
 
 TRACKING UPSTREAM BRANCHES
 It is used to track local files and the origin which is in the online server 
 It is used link the local files to the origin and we can use commands without needing to always mention the url of the oringin\
 git main  command-git push -u "place holder link"
 it also compares  local repositories with the ones in git with the ones in the origin
 git push -u "placeholder link"(for setting upstream)
 git branch -vv "placeholder link"(for setting upstream for individual branches)

 MANAGING MULTIPLE REMOTES
 We forking to manage multiple repositories 
 We have 3 files the forked copy,the origin and the one in our local pc
 for forking we click the fork button to get a copy of the repository and clone it later we we upstream link it with the origin
 for updating the origin we fetch it merge with local file and push to the origin

 Main git commands-
 git remote add upstream "Place holder link"(set original repo as an upstream)
Add the original repo as upstream

 GITHUB FUNDAMENTALS
 git is a free open source software present in all computers whereas git is the cloud platform where users can upload code,contribute to open source and and collaborate code together
 Creating a github repository
 To create a github repository we need to either make it an an empty repository and then link it to the origin or we can automatically include a README.md and a git ignore and a license too
 we use mkdir to create a folder and git init to make it into a repository
 and gitignore helps to ignore unncessary folders
 FORKING VS CLONING
 cloning directly installs the repositories folders into the local system whereas forking allows you to create a separate copy of it online in your account and clone it
 forking is useful for open source projects and cloning may face restrictions for contributing in open source
 Click fork button set the mode as upstream remote select a descriptive branch and make your changes and commit
 Push your branch to your fork (origin). Step 7: Click "Compare & pull request" on GitHub to propose the change
 PULL REQUESTS
 It is used to suggest changes to code and modify the code push it to the origin 
 we use git pull but use the git commit messages to tell what changes are advisable and git push it to the origin
 It is to propose changes and structured review before publishing

 Git issues and project is used to track bugs and errors so the team can claerly view which issues to resolve
 There are two ways these issues are fixed
 1)THere are tickets which have unique id's and these unique id's are named with specific issues so the team can identify and solve them
 2)There is a kanban board in git where it we can move the cards and view the progress and review it for the team 
 Backlog → In Progress → In Review → Done. are the categories
 git commit -m "Fix empty input crash, closes #42"

gh issue list

List all open issues
GitHub Pages are used to publish static websites with the format of html css and javascript 
it is also used to Deploying React/Vue/Next.js Apps where we automate deployment where we install dependencies runbuild,and deploy the dist/ or out/ folder to GitHub Pages.
 Github actions are written in the YAML format where they plan and execute automation which include installing dependencies and executing it which comes into the ci section

 Code review-It is important as feedback improves code in github users use pull requests for code review and the suggestions are supposed to be short respectful and meaningful and pr's are raised to give advises too
they use mainly git commit messages to send feedback and also approve them
Be specific on your feedback and keep your messages concise



 
 
 
 
 
 
 
 

 
 
 
