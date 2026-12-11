'use strict';

/* RELEASE ASSETS START */
const RELEASE = "0.6.1";
const BUILD = "b88c14fdc6eabea8";
const ASSETS = {
  "index.html": "6ab3f53ca2bed031c6f158a4d496f7513b2b26189b7ecb5560ccacdb05f55d81",
  "meta-data.json?v=0.6.1": "a266713d37520dc381cbb91271018ae0ce3551aa49cd4d35d4cfaa320b7784bf",
  "car-images.json?v=0.6.1": "0f305069a852919ad788a1619c05ff9bef3fa26b9099984874884b83f76fdc16",
  "icons/meta-lab-192.png?v=0.6.1": "fd25a15770d4d396727b5659a1a69aa850181910c4e2b168c17092495ab29e41",
  "icons/meta-lab-512.png?v=0.6.1": "82af31eb4c28543d95f934227b9918df693068dadd0d2f21a709ef22fed8f82e",
  "assets/cars/imola-thumb.webp?v=0.6.1": "bb4753584d0b0a50a3942a540775ed6bf63a2c3f4a8104212f9fc4cc0bfcb83e",
  "assets/cars/imola.webp?v=0.6.1": "26b36896605657faf1e63bfbb6071073e1e134952ff64aed19729d6fb80d299f",
  "assets/cars/exorcist-thumb.webp?v=0.6.1": "9b596bd98223b07593f5380d5631e26f189cdfeba355e1187972d12c3e9d0299",
  "assets/cars/exorcist.webp?v=0.6.1": "e8392eb8573618cea278b00aff4aaa6cf1e34034b0dba1e40f12d32f21944823",
  "assets/cars/fiat-500-f-thumb.webp?v=0.6.1": "75db12875131a25a6798147dc9ac2e8eb2b27fbd201758e2b21458a30a794dd0",
  "assets/cars/fiat-500-f.webp?v=0.6.1": "03dde7eb96ab98078dbad904398ca2d486ae309ebe664459682e294f0c47d65e",
  "assets/cars/alpine-a110-r-ultime-thumb.webp?v=0.6.1": "6c0ea11941c87465965f37f18b1564792208b215bf2720ed48f649ecb3691626",
  "assets/cars/alpine-a110-r-ultime.webp?v=0.6.1": "77a284bf7ef20b94d4b42b0646c5ad742a37a52f4ac79026e344d48f21889f25",
  "assets/cars/red-bull-rb14-thumb.webp?v=0.6.1": "6050c66c89341c7ea9a01612dd5baaf8bd9717286e81344f9329c07a33ff0e16",
  "assets/cars/red-bull-rb14.webp?v=0.6.1": "d090c9517cb691044f5322aa78156625601d5cf8df6918540367357e0b799ad5",
  "assets/cars/red-bull-rb20-alpha-gp-thumb.webp?v=0.6.1": "27d75799e67b0ed0256cc2a0ca0e5d8f3e8c1871c476f4631a837e69412d5a29",
  "assets/cars/red-bull-rb20-alpha-gp.webp?v=0.6.1": "08eb7108babbe0053a01c5374413999389004dc01427d692c70d9d1d7232ca90",
  "assets/cars/bmw-z4-sdrive35is-thumb.webp?v=0.6.1": "f8eed8d078af6c17ba8bd9edc65c1fcd27ce097a904ae44a0baa9df24a5d58cb",
  "assets/cars/bmw-z4-sdrive35is.webp?v=0.6.1": "82f8829670f61140ada3da36b672c08519da30a55405ff687ab5a08901ef60f9",
  "assets/cars/ford-mustang-hoonicorn-thumb.webp?v=0.6.1": "63c4a226e01d311c9c3ede322ae8d4c39f3b1ee1f77bb4f67e3dd3cc8c079d3e",
  "assets/cars/ford-mustang-hoonicorn.webp?v=0.6.1": "78449354e7660a28f94475ca3c8a9b121d09dd9c03e0ee42de603f4028e23954",
  "assets/cars/audi-s1-hoonitron-drift-thumb.webp?v=0.6.1": "a31c452b675d26c242702b53ae348f9a2b1a987025f3f0e60d2fba02fc202a52",
  "assets/cars/audi-s1-hoonitron-drift.webp?v=0.6.1": "01947ba74f9a64064dccbe04ab024ac2e9a759a52d1c244334ca0ee065b6dfb5",
  "assets/cars/yamaha-yz450f-thumb.webp?v=0.6.1": "f31a9b65302624c14e56d857e7a9fefc9663d496e3b432bcaed190082f5ed3f9",
  "assets/cars/yamaha-yz450f.webp?v=0.6.1": "1765ddcd7b330055f1ab3394386b94b62c96b76899be8924d0eb36352e51b0ad",
  "assets/cars/chevrolet-silverado-1500-monster-truck-thumb.webp?v=0.6.1": "e250327c44f5218d623d041d6d016f69e99559afd9f9e880c0e6f60783331309",
  "assets/cars/chevrolet-silverado-1500-monster-truck.webp?v=0.6.1": "baed044214dc6847332189fa8c5fcc551627cff0479165d41a4b9d2008ee3279",
  "assets/cars/gordon-murray-t-50-hypercar-thumb.webp?v=0.6.1": "836fff7ff39ccc39a03d8207c695ec36c35ed04bcd2e2e0ea55a156038cb9f46",
  "assets/cars/gordon-murray-t-50-hypercar.webp?v=0.6.1": "a8949c73fb0baf0523bb834d620ca1f524761120e0a2da2970d4172db1b8fe2f",
  "assets/cars/gordon-murray-t-33-hypercar-thumb.webp?v=0.6.1": "0e18a4582d1647a77909d6b4b3f752ecdd4bf53373c4e1eec70155b87c9a6124",
  "assets/cars/gordon-murray-t-33-hypercar.webp?v=0.6.1": "003e8c65afcc8c2dc181ca25593857b01e36fd35a52b2acde1e74c3e2628ee46",
  "assets/cars/gordon-murray-t-33-spider-hypercar-thumb.webp?v=0.6.1": "f5945a9b2adcbc74f67adf74730fa3ae3ccb476ceba5a5e63e9d31929b235915",
  "assets/cars/gordon-murray-t-33-spider-hypercar.webp?v=0.6.1": "ee0765702ea2892c1318c620b0e780db4f456dbda4062166d78b63fa5a7678f9",
  "assets/cars/mercedes-amg-one-hypercar-thumb.webp?v=0.6.1": "56ab4d1d13eee07f1c0156f4168c306df9a011da4ac6a2542ab181ed06fc4dd7",
  "assets/cars/mercedes-amg-one-hypercar.webp?v=0.6.1": "ef78f95d029c9120e62c20cf3e3fa016c8041f083c1da5d490618583c5c9d3d4",
  "assets/cars/ferrari-488-pista-hypercar-thumb.webp?v=0.6.1": "c078b3f067453d914db7b5fe6fc5445f17ddfda6f67a7d8f7fffaaebd5c83202",
  "assets/cars/ferrari-488-pista-hypercar.webp?v=0.6.1": "9c00d3766a43f4cd0d74e1e4e15020f392ca9de1683157cdeb8d80cc2ad95884",
  "assets/cars/ferrari-f8-spider-hypercar-thumb.webp?v=0.6.1": "d513a34cdf3a9e0a92d27cbc784485f59af437555cf37849d0c4089bd97cd443",
  "assets/cars/ferrari-f8-spider-hypercar.webp?v=0.6.1": "4c4411192f2bb7cf864610063220d29dd3daf19f64af0e01eb5e4db228f4e70f",
  "assets/cars/ferrari-laferrari-hypercar-thumb.webp?v=0.6.1": "bc24f45fb37b61f81acfb2443318d04dff49ed64d24ddd6d89fa11a5767591fc",
  "assets/cars/ferrari-laferrari-hypercar.webp?v=0.6.1": "6ff368bcece5a28cfb45da45a23721939eb61d77037cf56b772563e9670943bf",
  "assets/cars/porsche-918-spyder-hypercar-thumb.webp?v=0.6.1": "db903cb64424ac6092e8acf80f2f864653a402ddc60588d636d74cad533c4b03",
  "assets/cars/porsche-918-spyder-hypercar.webp?v=0.6.1": "c5803193b7b45ee868fb9fe6fa2f46024a46e07817cbd6d73c0293e7efb8b1ac",
  "assets/cars/bugatti-eb110-hypercar-thumb.webp?v=0.6.1": "f00ca49ac139ab34e0f0a4d13c79a4409bc0aeef927ac5eaa3629e1955ae0ec0",
  "assets/cars/bugatti-eb110-hypercar.webp?v=0.6.1": "654e11bf7e99c8eb22e40594205f10d3989507a13328ebdc559943e94831a3f0",
  "assets/cars/bugatti-centodieci-hypercar-thumb.webp?v=0.6.1": "5f28a22fc37cee0da5c962b11dd82a462c56e472198dc61d0a2bdf4bc9da9a59",
  "assets/cars/bugatti-centodieci-hypercar.webp?v=0.6.1": "70dbbf00d37798eb90c2e33de9acc137b2ce6da1d73f31512cdc422217b6347e",
  "assets/cars/koenigsegg-jesko-hypercar-thumb.webp?v=0.6.1": "b15bdd698fa274b11b2c81476a4b57b7ae69b19a48fe4c1468d94ce85e76424d",
  "assets/cars/koenigsegg-jesko-hypercar.webp?v=0.6.1": "cf2f120030b46e53abe38a0afe565dda8565013696f5cc93da03930bbcab1fb2",
  "assets/cars/hennessey-venom-f5-hypercar-thumb.webp?v=0.6.1": "a81a508cd3b078f39baed567b0c0a72ef8e1049c82d84887c23ab5c59216f6ac",
  "assets/cars/hennessey-venom-f5-hypercar.webp?v=0.6.1": "6781441be080691b2eebf55ea2268969f8a575e04412c3abd75fa621a3f85b7c",
  "assets/cars/bugatti-bolide-racing-thumb.webp?v=0.6.1": "92821ac2247424b6e0c54f78d57266597e001914480f661d6dcf644f43c53b63",
  "assets/cars/bugatti-bolide-racing.webp?v=0.6.1": "806359c0dcc7e9cab8fa83a140b800ae16c7d10682ac33802b311014d01785e9",
  "assets/cars/ferrari-f40-street-2-thumb.webp?v=0.6.1": "006cf0dedb7819da8d0d150cea38e1228f076d133d4f2c79b3e2d5941f07ddd5",
  "assets/cars/ferrari-f40-street-2.webp?v=0.6.1": "9b5ca7db01f123b63ee8053c9b1494f0d09623b95da6fa0287346e91feaf8ae3",
  "assets/cars/ferrari-f50-street-2-thumb.webp?v=0.6.1": "90be7b7a2cbb5f752faca4d984267815e1f0407683b201d5986c48d78e4afc58",
  "assets/cars/ferrari-f50-street-2.webp?v=0.6.1": "afec98028df8909bd6af9099e257e3848cf96dca39a03c8ede434efaa4c1b630",
  "assets/cars/ferrari-250-gto-street-1-thumb.webp?v=0.6.1": "2969bd28391448d6e4c7cbadd071dcea4bd2b983b859110243f72d9574699ad4",
  "assets/cars/ferrari-250-gto-street-1.webp?v=0.6.1": "821920225c8bbd848128517226e02a30a6b0054fbeb17402e940944854662064",
  "assets/cars/bmw-507-street-1-thumb.webp?v=0.6.1": "78631f023a82b8bf494d2ce276d548b83d3a797619f10cd5fdfd288d771f38e5",
  "assets/cars/bmw-507-street-1.webp?v=0.6.1": "9b64de8102830bcec96a85742e971a657b4913934d8d7d5e92657fdffa4d3608",
  "assets/cars/bmw-m3-2000-street-1-thumb.webp?v=0.6.1": "3becb7d20d9f5e8dce0ad1f0905f888c7fbe52920b20bdf30bd34c9e29b03207",
  "assets/cars/bmw-m3-2000-street-1.webp?v=0.6.1": "4a765a0cb1172042073ea0fba64c3ea288daacbdb6c55b885fc44efe1f534a33",
  "assets/cars/mazda-mx-5-miata-na-street-1-thumb.webp?v=0.6.1": "c038db77171d8a15d333d640139a6b32f8d57341dddfac39dcd39d0299095cbf",
  "assets/cars/mazda-mx-5-miata-na-street-1.webp?v=0.6.1": "853f6fa4793000dea2466937f8c9b66e958797b309a05de04dd82e554f1f3d16",
  "assets/cars/audi-rs-2-avant-street-1-thumb.webp?v=0.6.1": "9f9b79e653f84ad788034e71d771f3b210ce39498b060d488735a757e34ef859",
  "assets/cars/audi-rs-2-avant-street-1.webp?v=0.6.1": "e4baccd5c2e963538d8dccdbd5356253a6205da9dca61d1c59ac46111ff78a15",
  "assets/cars/chevrolet-corvette-1953-street-1-thumb.webp?v=0.6.1": "814b73f35cfab2dda1aaae65fa55446fe6b2f759c6085d1130e4c0455671992b",
  "assets/cars/chevrolet-corvette-1953-street-1.webp?v=0.6.1": "6a564ad9d7cd3e3c610ef5bc18cede482b77b11cc2adac42c751d88a4d17e457",
  "assets/cars/suzuki-jimny-street-1-thumb.webp?v=0.6.1": "c9ffee5e4c2942c9b3d485cef4709f74a89b3feb747704d9cced2af3723c54ec",
  "assets/cars/suzuki-jimny-street-1.webp?v=0.6.1": "e238a63072da0008f35b60f499dec7730aa15e378d3767aca5e3210b4ef33143",
  "assets/cars/lamborghini-huracan-sterrato-rally-thumb.webp?v=0.6.1": "5561aef2d5b868ec8e378076485f2c512a8fa53b4b6e02b7ff31aef5f6d5f848",
  "assets/cars/lamborghini-huracan-sterrato-rally.webp?v=0.6.1": "057c1cdbd5f7c39350eef1ab0aa9b807e23a004f25dda6205df6bb581757e02b",
  "assets/cars/audi-rs-q-e-tron-rally-raid-thumb.webp?v=0.6.1": "982e71d0209fd071297d4fb114b74835c2eb20af3160230be1f0a854b979c12e",
  "assets/cars/audi-rs-q-e-tron-rally-raid.webp?v=0.6.1": "13f339ebd94ec64c556a95bca4f1244c8b170c0e714be91d2b5614433bf2e611",
  "assets/cars/porsche-959-raid-rally-raid-thumb.webp?v=0.6.1": "a00eaf61329f9ee34429502358f4ab2b9e9a68a45169e1df45904fce56e181c8",
  "assets/cars/porsche-959-raid-rally-raid.webp?v=0.6.1": "aa41d9da35c1af8ca64c5cfe540b6848bcd8411725f0f8b340d2c431fad81b5e",
  "assets/cars/lancia-delta-s4-rally-thumb.webp?v=0.6.1": "638650339190ed8ce4741afd43d0bc00a17f3d53cb651f7d906d129d272ec799",
  "assets/cars/lancia-delta-s4-rally.webp?v=0.6.1": "e291227107507c5fd951fd96d6d863da21bc31e6e377a231a87add36a1316674",
  "assets/cars/peugeot-205-t16-evo2-rally-thumb.webp?v=0.6.1": "5e28487d84635d7607903b90061c97e78eb99b76eb005b610fbabff3986c04f9",
  "assets/cars/peugeot-205-t16-evo2-rally.webp?v=0.6.1": "564816429953118da43cf34f3a9bd9731470f0625d86a84db4155028a5389035",
  "assets/cars/porsche-taycan-turbo-s-street-2-thumb.webp?v=0.6.1": "7717ae9a52c5e99e29e8358f9ef1da14fa6f1827b2c9da628026fcf9078e0a90",
  "assets/cars/porsche-taycan-turbo-s-street-2.webp?v=0.6.1": "9a420d7267d35b5c2f3632000450bb7d55615b1dbc8a2e174ef8ec1672b5f3d7",
  "assets/cars/toyota-supra-a80-street-2-thumb.webp?v=0.6.1": "993e10d7d84681d26b399f19cd2dd78d79620bb78ff58db3cfb1c06327649b4f",
  "assets/cars/toyota-supra-a80-street-2.webp?v=0.6.1": "107132fcd3e91fe95bfa2239f0b25aabbd4f5766f1044db320cbfb0fa2007142",
  "assets/cars/nissan-skyline-gt-r-r32-street-2-thumb.webp?v=0.6.1": "77c2437810e946486a29ef5572f32ef81e8870725808ae49d17796af5b54ca6d",
  "assets/cars/nissan-skyline-gt-r-r32-street-2.webp?v=0.6.1": "491f1c0f5af2d5cdf85f359723c6e3b41df146c1c15543c0bc98513821514d7a",
  "assets/cars/bmw-m-hybrid-v8-no-20-racing-thumb.webp?v=0.6.1": "cb3eccb0eb6f5a394e27b2455e43043159afdb7c06b0b5e4697d2219cc69874a",
  "assets/cars/bmw-m-hybrid-v8-no-20-racing.webp?v=0.6.1": "ebf04f42b0937d5c891a8db1d74709a44f5cd7258ea440621ec41398089be8fd",
  "assets/cars/bmw-m-hybrid-v8-no-15-racing-thumb.webp?v=0.6.1": "b31009b51dadac34983d9c1fcc8832e467c090e9baabd3c64b41aaa17051edd4",
  "assets/cars/bmw-m-hybrid-v8-no-15-racing.webp?v=0.6.1": "a3a5cbb60c03f14a1aa21e8333fadd72280b3f239c747aebe4d4d055d1d1becb",
  "assets/cars/porsche-935-racing-thumb.webp?v=0.6.1": "ad9b8987d67981f03a40538da60f3f9d7dea384214fe262e587db73a706ce6ba",
  "assets/cars/porsche-935-racing.webp?v=0.6.1": "2999b7ed00bbadf1e49f5767bc8d8bc7dc951f9fc4296dafcaf2398981b837c5",
  "assets/cars/volkswagen-electric-r-racing-thumb.webp?v=0.6.1": "f4394c254908e800aa7915f281e2cc3a12933b926c5888dffa1e001254c94cff",
  "assets/cars/volkswagen-electric-r-racing.webp?v=0.6.1": "dbac94f3c623db084b16319ca468080e05d83b64737def576c1129f4baa13c43",
  "assets/cars/alfa-romeo-giulia-gtam-street-2-thumb.webp?v=0.6.1": "fc7267b0a24196dc13e223ee0452342a29de5eca7e4f5a63fad8a2893faf9b96",
  "assets/cars/alfa-romeo-giulia-gtam-street-2.webp?v=0.6.1": "e61cf14ec04ecb83c44040cd83631894e3096dec6db79cbea49c2e31f9fda139",
  "assets/cars/cadillac-ct5-v-blackwing-street-2-thumb.webp?v=0.6.1": "e4f68a86822e2304ad24fe9fab43f0832b486725a4286a846acd4e302e1321a3",
  "assets/cars/cadillac-ct5-v-blackwing-street-2.webp?v=0.6.1": "f3836228521711ad6cd890ade20cb96186675d951521efc6d3f594765480d337",
  "assets/cars/porsche-911-carrera-rs-2-7-street-1-thumb.webp?v=0.6.1": "c02d0aea551cd8f3e04c0c8edd692d9870901c0f40df159ce725116cafe6e2d4",
  "assets/cars/porsche-911-carrera-rs-2-7-street-1.webp?v=0.6.1": "0c954b285f3c9a6e662004d22dcae1916174612ffa5a164aaec8c997dcfbcfaa",
  "assets/cars/honda-integra-type-r-street-1-thumb.webp?v=0.6.1": "ea729731e7e0249b26ad56c8c969f1c3b851b2ea70fd48b57383285f99bd5f61",
  "assets/cars/honda-integra-type-r-street-1.webp?v=0.6.1": "b16d1e923dbebb9238699b9aba38f04b979eb053e064a4d9216bb5994e901000",
  "manifest.webmanifest?v=0.6.1": "8fe522bfcb2c066fb0891dcae1fb73b12add367b9695b580e383f8345bb90336",
  "app.css?v=0.6.1": "dcd253b9eb8c7fb3721748d28c338f99cfd189f4b1f770a6526738712ad454ce",
  "icons/meta-lab-180.png?v=0.6.1": "ddd8b15c774daa185f068c3c2eec9d12897df1371ceefff5c7f03ec59659f4eb",
  "data.js?v=0.6.1": "88058c5a2f9a548987c8d30d03ad7bcab794957f73948fce1dbcb9da3dbf0814",
  "personal.js?v=0.6.1": "19f278f1c7724de8b6fd124cbbac83612a6a2d628243df965630ef95c2319853",
  "analysis.js?v=0.6.1": "ba786c46d0267c8b25d1e05ec6f510134f32c8a0b009a11f4f4a5c94c5faf83a",
  "mine.js?v=0.6.1": "8c7e4603ad6ae474233a8731663c7942b5305176cbd4886d65c24cf675ec4475",
  "trend.js?v=0.6.1": "35911f1a03e81187bb4ebecd0d916d964726768c7bd234d7ce1b9ce59aa157d9",
  "car-photos.js?v=0.6.1": "0b208cf1664307231a0fe7bf301f390df77e58e6507425d2e57aaee3c76d27cd",
  "vehicle.js?v=0.6.1": "a87fe2f3890e6e2b77dc88807ccae9a6fc303fdf9ce85d087ac9c0f16552233c",
  "compare.js?v=0.6.1": "c70082b423cbbd0edef8f195f569eb43cc0efcdc413236fc32749302eb6c2a78",
  "app.js?v=0.6.1": "3e34cdd12483d7711fa05b520e804d8924ac3f759241a51e1f7551b522cc1077",
  "pwa.js?v=0.6.1": "71e86a909ae9b28883eea1cf4b93b95d28c38dc6c2acb41858f8aa8f38be39d2"
};
/* RELEASE ASSETS END */

const scope = new URL(self.registration.scope);
const cachePrefix = 'tcmf-meta-lab:' + scope.href + ':';
const releaseCache = cachePrefix + RELEASE + ':' + BUILD;
const assets = new Map(Object.entries(ASSETS).map(([path, hash]) => [new URL(path, scope).href, hash]));
const indexUrl = new URL('index.html', scope).href;
const activeMarker = new URL('._tcmf_active', scope).href;

async function verifiedFetch(url) {
  const response = await fetch(url, {cache: 'no-store', credentials: 'omit', redirect: 'error'});
  if (!response.ok) throw new Error('Release file unavailable');
  const bytes = await response.clone().arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hash = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
  if (hash !== assets.get(url)) throw new Error('Release file checksum mismatch');
  return response;
}

async function installRelease() {
  // Stage the whole release before writing anything. A failed install leaves the controller in place.
  const urls = [...assets.keys()];
  const entries = [];
  for (let index = 0; index < urls.length; index += 8) {
    entries.push(...await Promise.all(urls.slice(index, index + 8).map(async url => [url, await verifiedFetch(url)])));
  }
  const existing = (await caches.keys()).includes(releaseCache);
  const cache = await caches.open(releaseCache);
  try {
    for (const [url, response] of entries) await cache.put(url, response);
  } catch (error) {
    if (!existing) await caches.delete(releaseCache);
    throw error;
  }
}

async function previousReleases() {
  const names = (await caches.keys()).filter(name => name.startsWith(cachePrefix) && name !== releaseCache);
  const active = [];
  for (const name of names.reverse()) {
    const cache = await caches.open(name);
    if (await cache.match(activeMarker)) active.push(name);
  }
  return active;
}

async function activateRelease() {
  try {
    const cache = await caches.open(releaseCache);
    await cache.put(activeMarker, new Response(RELEASE));
    const previous = await previousReleases();
    // Keep one known-good release for fallback and for its still-open pages.
    await Promise.all(previous.slice(1).map(name => caches.delete(name)));
  } catch {
    // Cleanup is optional. The verified release is already installed.
  }
  await self.clients.claim();
}

async function releaseAsset(url) {
  const cache = await caches.open(releaseCache).catch(() => null);
  const cached = await cache?.match(url).catch(() => null);
  if (cached) return cached;
  if (assets.has(url)) {
    try {
      const response = await verifiedFetch(url);
      // A full or unavailable cache should not prevent a verified network response.
      await cache?.put(url, response.clone()).catch(() => {});
      return response;
    } catch {}
  }
  for (const name of await previousReleases().catch(() => [])) {
    const previous = await caches.open(name);
    const response = await previous.match(url);
    if (response) return response;
  }
  return new Response('アプリの保存済みファイルが見つかりません。オンラインで開き直してください。', {
    status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}
  });
}

self.addEventListener('install', event => event.waitUntil(installRelease()));
self.addEventListener('activate', event => event.waitUntil(activateRelease()));
self.addEventListener('message', event => {
  if (!event.source?.url?.startsWith(scope.href)) return;
  if (event.data === 'TCMF_RELEASE') event.ports[0]?.postMessage(RELEASE);
  if (event.data === 'TCMF_ACTIVATE') event.waitUntil(self.skipWaiting());
});
self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope.href)) return;

  const url = new URL(request.url);
  if (request.mode === 'navigate' && (url.pathname === scope.pathname || url.pathname === new URL(indexUrl).pathname)) {
    event.respondWith(releaseAsset(indexUrl));
  } else if (assets.has(url.href) || url.searchParams.has('v')) {
    event.respondWith(releaseAsset(url.href));
  }
});
