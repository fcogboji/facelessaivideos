const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Create videos directory if it doesn't exist
const videosDir = path.join(__dirname, '../public/videos');
if (!fs.existsSync(videosDir)) {
  fs.mkdirSync(videosDir, { recursive: true });
}

// Video generation commands for different themes
const videoCommands = [
  {
    name: 'forest-wildlife',
    command: `ffmpeg -f lavfi -i "color=c=0x2d5016:size=1280x720:duration=10" -vf "drawtext=text='Forest Wildlife':fontsize=60:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -c:v libx264 -preset fast -crf 23 -y "${videosDir}/forest-wildlife.mp4"`
  },
  {
    name: 'snow-adventures',
    command: `ffmpeg -f lavfi -i "color=c=0x87ceeb:size=1280x720:duration=10" -vf "drawtext=text='Snow Adventures':fontsize=60:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -c:v libx264 -preset fast -crf 23 -y "${videosDir}/snow-adventures.mp4"`
  },
  {
    name: 'space-station',
    command: `ffmpeg -f lavfi -i "color=c=0x4b0082:size=1280x720:duration=10" -vf "drawtext=text='Space Station':fontsize=60:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -c:v libx264 -preset fast -crf 23 -y "${videosDir}/space-station.mp4"`
  },
  {
    name: 'moon-surface',
    command: `ffmpeg -f lavfi -i "color=c=0x696969:size=1280x720:duration=10" -vf "drawtext=text='Moon Surface':fontsize=60:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -c:v libx264 -preset fast -crf 23 -y "${videosDir}/moon-surface.mp4"`
  },
  {
    name: 'ocean-depths',
    command: `ffmpeg -f lavfi -i "color=c=0x008080:size=1280x720:duration=10" -vf "drawtext=text='Ocean Depths':fontsize=60:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -c:v libx264 -preset fast -crf 23 -y "${videosDir}/ocean-depths.mp4"`
  },
  {
    name: 'mountain-peaks',
    command: `ffmpeg -f lavfi -i "color=c=0xff8c00:size=1280x720:duration=10" -vf "drawtext=text='Mountain Peaks':fontsize=60:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -c:v libx264 -preset fast -crf 23 -y "${videosDir}/mountain-peaks.mp4"`
  }
];

console.log('🎬 Generating sample videos for landing page showcase...');

videoCommands.forEach((video, index) => {
  try {
    console.log(`📹 Creating ${video.name}... (${index + 1}/${videoCommands.length})`);
    execSync(video.command, { stdio: 'pipe' });
    console.log(`✅ ${video.name} created successfully!`);
  } catch (error) {
    console.log(`⚠️  Could not create ${video.name} (FFmpeg not available or error occurred)`);
    console.log(`   This is normal if FFmpeg isn't installed. Videos will show as static content.`);
  }
});

console.log('\n🎉 Sample video generation complete!');
console.log('📁 Videos saved to: public/videos/');
console.log('🌐 Landing page will now display infinite video loops!');
