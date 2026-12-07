// Link-gii hore (privacy.html) ha shaqeeyo: Meta iyo meelo kale ayaa laga yaabaa inay isticmaalaan
import { copyFileSync } from 'node:fs';

copyFileSync('out/privacy/index.html', 'out/privacy.html');
console.log('out/privacy.html ✓');
