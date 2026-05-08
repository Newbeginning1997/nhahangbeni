const https = require('https');
const fs = require('fs');
const path = require('path');

const urls = [
  "https://lh3.googleusercontent.com/p/AF1QipONCrN6oq1KVtDmxhopKx-e3BCwgGklEyO3eaUh=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFBYTlWFOu3OXV97qvl8D4ccOI79W7a5--RSPXXGVXEysaTW7xiU1MxSp4VWLgcXHKtNlObKnvkYJXLnmNSpGjNLbUyTbAxBzrpP5p2q2NSnlX9-7v8lsW49JeMfMhJETEy1s0huMo5smph=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAF1FSZLNotbcUK3RelQmtcBQZ-eGO-hm7qJUJVMaeB2bMtRtAZB-SRh8OwN5mCcTtiABaxs-R1TC_Av0AbARB4lpsqS6GKsGYn7Z9pB7Rb4Rj_7N4rqzyU0MTORB490vwgd3Ka3bo5p65U=s1600",
  "https://lh3.googleusercontent.com/p/AF1QipMi9NucPQQczLbULbHRIJe02GRzSF772byAhe3H=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHhldLo0lJfw-YDpvNEPoCqiDN6B9ImFpgAHDx_a9IS8suA0tMN1xK2cM6QZdsGcm4KDhY1RgmzSHMZ6qFZESM0zmdL-mczKoHaVEnmTcGukQtAey5Q_JDlsny_RRUj0BiFfGnXw7FFJPdz=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEiWqhSUnpQYJ8hvoQbtNYzngKpiKNu621KaVIwzj2iN9Cmv7NcfPm2BxA-DtL7_QYtn39MRoHbRmYLZNUKtfw9naiUtESw45uz-tyRS4qZ2xikrBjuHBUY2JtSiAF4CGCKHTi8DArIzOM=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAF7YMNZqGZH8HghYw5M-_cJeSjiQJHpTsnTs0TNjolbagNctKb4V-WcgRXhFeUQdBjibQILqpSGAdTEKK6vJVtyJv9ro4j4eBty3xfNXyUHoC-q7MLsXZ9unU_4Hdet9CMzvunSJfIlMnWj=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE0L-p_HZKvzgwX7fCRTJc6c2xl6ks90sRNXPYoo_Fi9YuL-pH0-R_ZipVwVDdXdpkS7OisHu4WsGj7COy7eQIYpnFMVS17HfQAfJW9myZx5a-TBRr62pGuU_ge17O6_TjpKMwVjwP9bjtY=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHeoChNRddc66-B5LXQjhnE1zZM8cNZmyimzL8Rw_PhCi5Hdk8cJtkPeEeOMoSEf0QGenF6rtioG69lByJ_4AiDRCJV8HL_IvXNLQD2JCE4B9NKwvIgZEr087x8dZQprvS66Du2ghxee1cy=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFjyiX4RglMOcwSK0cLl-EXA0qV6-fGkYVNP0jcSRcTPtiaY7GbJkrCNOWk5RW9HygR5aKZzwnboXyXvl8nEEYPvkMjcqvBsGaSJNnw1pYOKpgppDTrjug-St4RHy_qZ83_47mcXORJc9ep=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFu1iMxfTe4Asylyk3Ji8hcIhTbGcGtXnvQTaGwGCw0NOwFdbr1OYGGFtVX9Eetz-gugeXuBt1xNWpuvQFf_c16iJUqLI5p_IGaKdRkAXOZ5V4DgH51RSf6QN1mbNMKWoOwnq2Y=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFPbfz-kb7HMzUbTmyEXJS-8bQt7wsLzOPNuH09BFDR4Pka0Q9_Tm9Jur6J3a__lQ2Cormq6iGfFyf75vCxRVlodw6ecA1u46aM2rXmgQFWeFqtilGzCdiTxO8ZkWtncLBm8rKjd1NOXUGZ=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGZbbnXpfY9DkoSwB1tKIcaGaSkgu8VSzIrpPrdQqqQ_RgFikO-6gd9IdK6HNOEDqiXA4xz0UfH4P847UD7LI-UULetX7wNVusM2MdLHlQnxlytSVRNzuzEIX5H-TixOYqwAgMFBZWbu29p=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAH4rSqzicDr8KgWRu879BmkeFfc5dfmwyX-VPs9tYAq1jh3YU8HuG3vxRzZ6AyUxMyrepiJvUIFZMihXnCvYlD8GebVeCxcSVpu4qOaV02g5Xb6q-tIjU0DFRfRO2tOSXH9-Y3cEgcyTdNO=s1600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEXeO92vVgbr4pEKejkGsf3wEmgfLb55VB-IMJoc5OX7AVp3sLmZaCSOziNzQJlXyHST0rG8LxLp399O2JwmpEzDjonMLb93Z-n_buSVGlrtEW0RBZwKsuKCWQIiWs42Zj3Ra-VEw=s1600"
];

const destDir = path.join(__dirname, 'assets', 'images', 'gallery');

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
};

async function main() {
  for (let i = 0; i < urls.length; i++) {
    const filename = `img-${i + 1}.jpg`;
    console.log(`Downloading ${filename}...`);
    try {
      await download(urls[i], path.join(destDir, filename));
      console.log(`Successfully downloaded ${filename}`);
    } catch (err) {
      console.error(`Failed to download ${filename}:`, err);
    }
  }
}

main();
