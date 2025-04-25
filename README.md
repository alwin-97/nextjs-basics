Inorder to create nextjs app, use the following command in the terminal

    npx create-next-app@latest

This creates a project with the project with the name you have given while creating the project.

    npx next -v 

Command will give you the version of nextjs installed

Inorder to work for the project, move to the present working directory in the terminal and type the command:

    npm run dev

----

| # | Topic | Task |
|----|----|----|
| 1 | Installing and discussion on the project folder structure | |
| 2 | Routing (File System based routing using page.js file, ref. app folder) <br> - File based routes (folder and page.js) <br> - Nested Routes (Folder inside folder in the app folder with page.js ref. task-list folder in app) <br> - Dynamic Routes (ref. products folder in app) <br> - Nested Dynamic Routes (refer reviews folder in products folder)  <br> - 404 Page not found error |![alt text](./docimages/task1.png) localhost:3000/docs/feature1/concept1  |
| 3 | Catch-all Segments (refer docs folder in app), helps to give a page if the url is not existing <br> Custom 404 page (refer to not-found.js file) <br> Private Route is a folder with _ in the begining and it will not be made as route. If you want to view the underscore in the url, use '%5F' in the folder name instead of _lib, refer _lib folder. <br> Route Groups helps to logically organise the routes and project files without impacting the URL structure (folders: register, login and forgot-passoword in app folder), here auth is not need to be in the url name. | |
| 4 | Layouts. <br> Headers and Footers can be set in the layout.js page. <br> If you want custom layout pages (Nested Layouts), you can have it in the folder (see product folder) <br> Multiple Root Layouts - used to structure different root layouts to different pages. This is achieved using route groups by moving the folders and page.js and layout.js file into different route groups and styling the layout.js file. | |
| 5 | Metadata. <br> Metadata object helps to give additional infromation in the page. The metadata objects can be exported from each page, and the page wise metadata is given more priority than the layout one. <br> There is static metadata (ex, visit about page). In Dynamic metadata, we can generate metadata information in dynamic pages ([productid]/page.js file). To handle metadata in clinet compoents (refer counter folder) | |
| 6 | Parallel Routes - refer complex-dashboard | |
| | | | |

