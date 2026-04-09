const fs = require('fs');

const items = [
  { src: 'C:\\Users\\sanka\\.gemini\\antigravity\\brain\\2e1a4ee6-ab5b-4e10-8f7e-cf55031f15dc\\bearded_dragon_1775661136899.png', dest: 'C:\\Users\\sanka\\OneDrive\\Desktop\\apps\\public\\images\\bearded_dragon.png' },
  { src: 'C:\\Users\\sanka\\.gemini\\antigravity\\brain\\2e1a4ee6-ab5b-4e10-8f7e-cf55031f15dc\\guinea_pig_1775661151445.png', dest: 'C:\\Users\\sanka\\OneDrive\\Desktop\\apps\\public\\images\\guinea_pig.png' },
  { src: 'C:\\Users\\sanka\\.gemini\\antigravity\\brain\\2e1a4ee6-ab5b-4e10-8f7e-cf55031f15dc\\heating_lamp_1775661165050.png', dest: 'C:\\Users\\sanka\\OneDrive\\Desktop\\apps\\public\\images\\heating_lamp.png' }
];

items.forEach(item => {
  try {
    fs.copyFileSync(item.src, item.dest);
    console.log('Copied ' + item.dest);
  } catch (err) {
    console.error('Error copying ' + item.dest, err);
  }
});
