import dotenv from 'dotenv'
import path from 'path'

export class Env{
    public static load():void{
        // try project root .env first
        const rootResult = dotenv.config();
        if (rootResult.error || !rootResult.parsed) {
            // fallback to src/.env (common when .env is placed inside src)
            const srcEnvPath = path.resolve(process.cwd(), 'src', '.env')
            const srcResult = dotenv.config({ path: srcEnvPath })
            if (srcResult.error) {
                console.warn('Env.load: no .env found in project root or src/.env')
            } else {
                console.log(`Env.load: loaded env from ${srcEnvPath}`)
            }
        } else {
            console.log('Env.load: loaded env from project root .env')
        }
    }
}
export default Env