import server_url from "./server_url"

//addresumeAPI-POST

export const addresumeAPI=async(resume)=>{
    return await commonAPi('POST', ${server_url}/resumes`,resume)
}

// editresumeAPI

export const editResumeAPI=async(id,resume)=>{
    return await commonAPI('PUT',$ {server_url}/resume/${id}',resume )
}

//addDownloadHistoryApi
export const addDownloadHistoryAPI=async(resume)=>{
    return await commonAPI('POST', `${server-url}/history`,resume)
 
//GetdownloadHistoryAPI

    export const getDownloadHistoryAPI=async()=>{
    return await commonAPI('GET', `${server-url}/history`,{})

//deleteDownloadHistoryAPI
    
export const deleteDownloadHistoryApi=async(id)=>{
return await commonAPI('DELETE', `${server-url}/history`,{})

    }