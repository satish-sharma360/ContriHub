import { App } from './app';
import { Database } from './config/db';
import {Env}  from './config/env'
import { GitHubsyncCron } from './cron/githubSync.cron';


Env.load();

async function bootstrap():Promise<void> {
    await Database.connect();
    
    const appInstance = new App();

    const PORT = process.env.PORT || 5000;

    appInstance.app.listen(PORT ,()=>{
        console.log(`🚀 Server running on port ${PORT}`)
    })
}
GitHubsyncCron.start()
bootstrap();