
import { readFile } from 'fs/promises';



const gettext=(p)=> readFile(p,'utf-8');

//  const gettext = (path) => {
//   return new Promise((resolve, reject) => {
//     readFile(path, "utf8", (err, data) => {

//       if (err) reject(err);

//       if (data) resolve(data);
//     });
//   });
// };

export default gettext