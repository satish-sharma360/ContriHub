import axios from "axios"

export class PullRequestService{
    public static async createPR(accesstoken:string ,owner:string , repo:string ,title:string ,body:string , head:string , base:"main"){
        const url = `https://api.github.com/repos/${owner}/${repo}/pulls`

        const response = await axios.post(url,
            {
                title,
                body,
                head,
                base
            },{
                headers:{
                    Authorization:`Bearer ${accesstoken}`,
                    Accept: "application/vnd.github+json"
                }
            }
        )
        return response.data
    }
}

export default PullRequestService;