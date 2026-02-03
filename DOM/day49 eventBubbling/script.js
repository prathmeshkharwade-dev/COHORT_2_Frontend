const reels = [
  {
    ismuted:true,
    username: "adventure_seeker_jane",
    likeCount: 12450,
    isLiked: false,
    commentCount: 342,
    caption: "Exploring hidden gems in the mountains 🏔️🌟 #adventure #nature #explore",
    video: "reels/1.mp4",
    userProfile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    shareCount: 1200,
    isFollowed: true
  },
  {
    ismuted:true,
    username: "code_master_dev",
    likeCount: 8500,
    isLiked: true,
    commentCount: 890,
    caption: "Building the future with code 💻🚀 #programming #tech #innovation",
    video: "reels/2.mp4",
    userProfile: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    shareCount: 2500,
    isFollowed: false
  },
  {
    ismuted:true,
    username: "culinary_artist_chef",
    likeCount: 45200,
    isLiked: false,
    commentCount: 1200,
    caption: "Whipping up magic in the kitchen 🍳✨ #cooking #food #chef",
    video: "reels/3.mp4",
    userProfile: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=150",
    shareCount: 5600,
    isFollowed: true
  },
  {
    ismuted:true,
    username: "gym_beast_mike",
    likeCount: 3200,
    isLiked: false,
    commentCount: 150,
    caption: "Pushing limits every day 💪🔥 #fitness #workout #motivation",
    video: "reels/4.mp4",
    userProfile: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    shareCount: 89,
    isFollowed: false
  },
  {
    ismuted:true,
    username: "art_soul_studio",
    likeCount: 156000,
    isLiked: true,
    commentCount: 4500,
    caption: "Colors that speak louder than words 🎨🖼️ #art #creativity #design",
    video: "reels/5.mp4",
    userProfile: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150",
    shareCount: 12000,
    isFollowed: true
  },
  {
    ismuted:true,
    username: "pet_love_corner",
    likeCount: 89000,
    isLiked: true,
    commentCount: 2100,
    caption: "Unconditional love from my furry friend 🐕❤️ #pets #dogs #love",
    video: "reels/6.mp4",
    userProfile: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
    shareCount: 34000,
    isFollowed: true
  },
  {
    ismuted:true,
    username: "home_hack_guru",
    likeCount: 5600,
    isLiked: false,
    commentCount: 230,
    caption: "Transforming spaces on a budget 🛠️🏡 #diy #homedecor #tips",
    video: "reels/7.mp4",
    userProfile: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    shareCount: 950,
    isFollowed: false
  },
  {
    ismuted:true,
    username: "melody_maker_band",
    likeCount: 21000,
    isLiked: false,
    commentCount: 670,
    caption: "Creating tunes that touch the soul 🎵🎸 #music #guitar #band",
    video: "reels/8.mp4",
    userProfile: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    shareCount: 1500,
    isFollowed: true
  },
  {
    ismuted:true,
    username: "wonder_world_science",
    likeCount: 42000,
    isLiked: true,
    commentCount: 1100,
    caption: "Unlocking the mysteries of the universe 🔬🌍 #science #facts #discovery",
    video: "reels/9.mp4",
    userProfile: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150",
    shareCount: 8900,
    isFollowed: false
  },
  {
    ismuted:true,
    username: "style_icon_vogue",
    likeCount: 18900,
    isLiked: false,
    commentCount: 450,
    caption: "Fashion that defines you 👗💃 #fashion #style #outfit",
    video: "reels/10.mp4",
    userProfile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    shareCount: 670,
    isFollowed: true
  }
];
var allReels = document.querySelector('.all-reels')
     


function addData(){
  var sum = ''
  reels.forEach(function(elem,idx){
    sum = sum +`<div class="reel">
             <video autoplay loop ${elem.ismuted?'muted':''} src="${elem.video}">
             </video>
              <div class="mute" id=${idx}>
              ${elem.ismuted?'<i class="ri-volume-mute-fill"></i>':'<i class="ri-volume-up-line"></i>'}
             
              </div>  
              <div class="bottom">
                <div class="user">
                  <img src="${elem.userProfile}" alt="">
                  <h4>${elem.username}</h4>
                  <button id=${idx} class="follow">${elem.isFollowed?'Unfollow':'Follow'}</button>
                </div>
                 <h3>${elem.caption}</h3>
              </div>
            <div class="right">
                <div id="${idx}" class="like">
                    <h4 class="like-icon">${elem.isLiked ?'<i class="love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>' }</h4>
                    <h6>${elem.likeCount}</h6>
                </div>
                 <div class="comment">
                    <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
                    <h6>${elem.commentCount}</h6>
                </div>
                 <div class="share">
                    <h4 class="share-icon"><i class="ri-share-forward-line"></i></h4>
                    <h6>${elem.shareCount}</h6>
                </div>
                <div class="menu">
                    <h4 class="menu-icon"><i class="ri-more-2-line"></i></h4>
                    <h6>88</h6>
                </div>
            </div>
           </div> `

})

allReels.innerHTML = sum
}

addData()


allReels.addEventListener('click', function(dets){

if(dets.target.className == 'like'){
  if(!reels[dets.target.id].isLiked){

  reels[dets.target.id].likeCount++
  reels[dets.target.id].isLiked = true
  }else{
     reels[dets.target.id].likeCount--
  reels[dets.target.id].isLiked = false
  }

   addData()
}
if(dets.target.className == 'follow'){
  if(!reels[dets.target.id].isFollowed){
    reels[dets.target.id].isFollowed = true
  }else{
    reels[dets.target.id].isFollowed = false
  }

   addData()
}


if(dets.target.className == 'mute'){
  if(!reels[dets.target.id].ismuted){
    reels[dets.target.id].ismuted = true
  }else{
    reels[dets.target.id].ismuted = false
  }

   addData()
}
 
})



