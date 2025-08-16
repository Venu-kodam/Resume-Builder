import axios from 'axios'

export function saveResume(data){
  return axios.post(process.env.NEXT_PUBLIC_BACKEND_URL + '/resumes', data)
}

export function loadResume(id){
  return axios.get(process.env.NEXT_PUBLIC_BACKEND_URL + '/resumes/' + id)
}
