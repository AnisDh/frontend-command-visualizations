> The code from this repository has been integrated to the [frontend-platform monorepo](https://github.com/cyberrangecz/frontend-platform), where development and maintenance continue.

# Training command graph visualization

Library for visualization of used commands in a training session.

For information on usage, see library [README.md](projects/command-visualizations/README.md)

## Running the demo app locally

1. Pull and run the[Training service](https://github.com/cyberrangecz/backend-training), the [Adaptive training service](https://github.com/cyberrangecz/backend-adaptive-training) and the [User and group service](https://github.com/cyberrangecz/backend-user-and-group) or the whole [deployment](https://github.com/cyberrangecz/devops-helm).
2. Configure [environment.local.ts](projects/command-visualizations-example-app/src/environments/environment.local.ts), pointing to the services.
3. Install dependencies by running `npm install`.
4. Run the project by running `npm run start`.
5. Navigate to `https://localhost:4200/`. The app will automatically reload if you change any of the source files. The app will be running with self-signed certificate, so you will need to accept the security exception in the browser.
