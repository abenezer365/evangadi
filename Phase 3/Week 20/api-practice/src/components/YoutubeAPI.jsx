import React from 'react'
import { useState, useEffect } from 'react'

function YoutubeAPI() {
    const [result, setResult] = useState([])
    useEffect(()=>{
       fetch('https://www.googleapis.com/youtube/v3/search?key=AIzaSyCMzfacuOq8Nel8o7FBrkG0acKVvyFaN_g&channelId=UCE_M8A5yxnLfW0KghEeajjw&part=snippet,id&order=date&maxResults=12')
       .then(data => data.json())
       .then(data => setResult(() =>data.items))
       .catch(error => console.error('Error fetching data:', error));
    },[])

  return (
    <>
        <h1>Youtube Data Fetching (API) </h1>
        <div className="video-grid">
      {result.map((item)=>{
        return (
        <a href={`https://www.youtube.com/watch?v=${item.id.videoId}`} key={item.id.videoID}>
            <div className="video-card">
                <img className="thumbnail" src={item.snippet.thumbnails.high.url} alt="Video Thumbnail" />
                <div className="video-title">{item.snippet.title}</div>
                <div className="video-description">{item.snippet.description}</div>
                <div className="video-date">Published: {item.snippet.publishTime}</div>
            </div>
         </a>
        )
      })}
      </div>
      </>
  )
}

export default YoutubeAPI
