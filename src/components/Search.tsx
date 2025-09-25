import React from 'react'

const Search = ({searchData}:{searchData:Function}) => {
  return (
    <div className=''>
        <input type="text" onChange={(e)=> searchData(e.target.value)} placeholder='Search GitHub Repositories' className='border rounded-md p-2 w-1/2'/>
    </div>
  )
}

export default Search