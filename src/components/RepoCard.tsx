import React from 'react'

const RepoCard = ({item}:{item:any}) => {
  return (
    <div className=' border border-black flex space-x-2 '>
        <span className="name">{item.name}</span>
        <span className="name">{item.stargazers_count}</span>
        <span className="name">{item.language}</span>
        <span className="name">{item.updated_at}</span>
    </div>
  )
}

export default RepoCard