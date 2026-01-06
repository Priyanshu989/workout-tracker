# How to Push to GitHub

Since you have initialized the project and committed the code locally, follow these steps to put it on GitHub:

1.  **Create a Repository on GitHub**:
    *   Go to [github.com/new](https://github.com/new).
    *   Name your repository (e.g., `workout-tracker`).
    *   **Do not** check "Initialize this repository with a README" (since you already have code).
    *   Click **Create repository**.

2.  **Connect your Local Repo to GitHub**:
    Copy the commands from the section **"…or push an existing repository from the command line"**. They will look like this (replace `YOUR_USERNAME` with your actual GitHub username):

    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/workout-tracker.git
    git branch -M main
    git push -u origin main
    ```

3.  **Run the commands**:

    Paste those commands into your terminal here.

## Summary of what we did locally:
*   Created a `.gitignore` to prevent `node_modules` and `database.sqlite` from being uploaded.
*   Initialized a git repo.
*   Committed all your project files.
