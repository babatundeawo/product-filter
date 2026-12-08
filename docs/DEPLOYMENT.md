# Deployment guide

1. On github.com/babatundeawo create a **public** repository (leave "Add a README" unticked).
2. In GitHub Desktop: File > Clone repository > pick it > Clone.
3. Extract the ZIP into the cloned folder. If you cannot see `.github`, open File Explorer > View > Show > Hidden items.
4. In GitHub Desktop write the summary `Add product filter` > Commit to main > Push origin.
5. On github.com open the repository > Settings > Pages > Source > choose **GitHub Actions**.
6. Open the Actions tab. A green tick means it is live. If the run did not start, click "Deploy to GitHub Pages" > Run workflow.
7. Your site is at https://babatundeawo.github.io/REPOSITORY-NAME/

To change products, edit `js/products.js` and commit again.
To roll back: open the bad commit on github.com > Revert.
