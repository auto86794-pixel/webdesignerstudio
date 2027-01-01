import {randomBytes,scryptSync} from 'node:crypto';
const password=randomBytes(24).toString('base64url');
const salt=randomBytes(16);
console.log('Admin jelszó (mentsd jelszókezelőbe): '+password);
console.log('STUDIO_ADMIN_PASSWORD_HASH=scrypt:'+salt.toString('hex')+':'+scryptSync(password,salt,64).toString('hex'));
console.log('STUDIO_SESSION_SECRET='+randomBytes(32).toString('hex'));
