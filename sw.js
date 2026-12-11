'use strict';

/* RELEASE ASSETS START */
const RELEASE = "0.6.2";
const BUILD = "5be9ff2268857fd6";
const ASSETS = {
  "index.html": "d833795d5b9d6f4a29c816089a8528a1c7613e318c4e6f6f057c31a274bd962f",
  "meta-data.json?v=0.6.2": "a266713d37520dc381cbb91271018ae0ce3551aa49cd4d35d4cfaa320b7784bf",
  "car-images.json?v=0.6.2": "9a2bc6d4eb4745236a3dcbfd44a07632cb8e19fd401939425e2175db3803f989",
  "icons/meta-lab-192.png?v=0.6.2": "fd25a15770d4d396727b5659a1a69aa850181910c4e2b168c17092495ab29e41",
  "icons/meta-lab-512.png?v=0.6.2": "82af31eb4c28543d95f934227b9918df693068dadd0d2f21a709ef22fed8f82e",
  "assets/cars/imola-thumb.webp?v=0.6.2": "bb4753584d0b0a50a3942a540775ed6bf63a2c3f4a8104212f9fc4cc0bfcb83e",
  "assets/cars/imola.webp?v=0.6.2": "26b36896605657faf1e63bfbb6071073e1e134952ff64aed19729d6fb80d299f",
  "assets/cars/exorcist-thumb.webp?v=0.6.2": "9b596bd98223b07593f5380d5631e26f189cdfeba355e1187972d12c3e9d0299",
  "assets/cars/exorcist.webp?v=0.6.2": "e8392eb8573618cea278b00aff4aaa6cf1e34034b0dba1e40f12d32f21944823",
  "assets/cars/fiat-500-f-thumb.webp?v=0.6.2": "75db12875131a25a6798147dc9ac2e8eb2b27fbd201758e2b21458a30a794dd0",
  "assets/cars/fiat-500-f.webp?v=0.6.2": "03dde7eb96ab98078dbad904398ca2d486ae309ebe664459682e294f0c47d65e",
  "assets/cars/alpine-a110-r-ultime-thumb.webp?v=0.6.2": "6c0ea11941c87465965f37f18b1564792208b215bf2720ed48f649ecb3691626",
  "assets/cars/alpine-a110-r-ultime.webp?v=0.6.2": "77a284bf7ef20b94d4b42b0646c5ad742a37a52f4ac79026e344d48f21889f25",
  "assets/cars/red-bull-rb14-thumb.webp?v=0.6.2": "6050c66c89341c7ea9a01612dd5baaf8bd9717286e81344f9329c07a33ff0e16",
  "assets/cars/red-bull-rb14.webp?v=0.6.2": "d090c9517cb691044f5322aa78156625601d5cf8df6918540367357e0b799ad5",
  "assets/cars/red-bull-rb20-alpha-gp-thumb.webp?v=0.6.2": "27d75799e67b0ed0256cc2a0ca0e5d8f3e8c1871c476f4631a837e69412d5a29",
  "assets/cars/red-bull-rb20-alpha-gp.webp?v=0.6.2": "08eb7108babbe0053a01c5374413999389004dc01427d692c70d9d1d7232ca90",
  "assets/cars/bmw-z4-sdrive35is-thumb.webp?v=0.6.2": "f8eed8d078af6c17ba8bd9edc65c1fcd27ce097a904ae44a0baa9df24a5d58cb",
  "assets/cars/bmw-z4-sdrive35is.webp?v=0.6.2": "82f8829670f61140ada3da36b672c08519da30a55405ff687ab5a08901ef60f9",
  "assets/cars/ford-mustang-hoonicorn-thumb.webp?v=0.6.2": "63c4a226e01d311c9c3ede322ae8d4c39f3b1ee1f77bb4f67e3dd3cc8c079d3e",
  "assets/cars/ford-mustang-hoonicorn.webp?v=0.6.2": "78449354e7660a28f94475ca3c8a9b121d09dd9c03e0ee42de603f4028e23954",
  "assets/cars/audi-s1-hoonitron-drift-thumb.webp?v=0.6.2": "a31c452b675d26c242702b53ae348f9a2b1a987025f3f0e60d2fba02fc202a52",
  "assets/cars/audi-s1-hoonitron-drift.webp?v=0.6.2": "01947ba74f9a64064dccbe04ab024ac2e9a759a52d1c244334ca0ee065b6dfb5",
  "assets/cars/yamaha-yz450f-thumb.webp?v=0.6.2": "f31a9b65302624c14e56d857e7a9fefc9663d496e3b432bcaed190082f5ed3f9",
  "assets/cars/yamaha-yz450f.webp?v=0.6.2": "1765ddcd7b330055f1ab3394386b94b62c96b76899be8924d0eb36352e51b0ad",
  "assets/cars/chevrolet-silverado-1500-monster-truck-thumb.webp?v=0.6.2": "e250327c44f5218d623d041d6d016f69e99559afd9f9e880c0e6f60783331309",
  "assets/cars/chevrolet-silverado-1500-monster-truck.webp?v=0.6.2": "baed044214dc6847332189fa8c5fcc551627cff0479165d41a4b9d2008ee3279",
  "assets/cars/gordon-murray-t-50-hypercar-thumb.webp?v=0.6.2": "836fff7ff39ccc39a03d8207c695ec36c35ed04bcd2e2e0ea55a156038cb9f46",
  "assets/cars/gordon-murray-t-50-hypercar.webp?v=0.6.2": "a8949c73fb0baf0523bb834d620ca1f524761120e0a2da2970d4172db1b8fe2f",
  "assets/cars/gordon-murray-t-33-hypercar-thumb.webp?v=0.6.2": "0e18a4582d1647a77909d6b4b3f752ecdd4bf53373c4e1eec70155b87c9a6124",
  "assets/cars/gordon-murray-t-33-hypercar.webp?v=0.6.2": "003e8c65afcc8c2dc181ca25593857b01e36fd35a52b2acde1e74c3e2628ee46",
  "assets/cars/gordon-murray-t-33-spider-hypercar-thumb.webp?v=0.6.2": "f5945a9b2adcbc74f67adf74730fa3ae3ccb476ceba5a5e63e9d31929b235915",
  "assets/cars/gordon-murray-t-33-spider-hypercar.webp?v=0.6.2": "ee0765702ea2892c1318c620b0e780db4f456dbda4062166d78b63fa5a7678f9",
  "assets/cars/mercedes-amg-one-hypercar-thumb.webp?v=0.6.2": "56ab4d1d13eee07f1c0156f4168c306df9a011da4ac6a2542ab181ed06fc4dd7",
  "assets/cars/mercedes-amg-one-hypercar.webp?v=0.6.2": "ef78f95d029c9120e62c20cf3e3fa016c8041f083c1da5d490618583c5c9d3d4",
  "assets/cars/ferrari-488-pista-hypercar-thumb.webp?v=0.6.2": "c078b3f067453d914db7b5fe6fc5445f17ddfda6f67a7d8f7fffaaebd5c83202",
  "assets/cars/ferrari-488-pista-hypercar.webp?v=0.6.2": "9c00d3766a43f4cd0d74e1e4e15020f392ca9de1683157cdeb8d80cc2ad95884",
  "assets/cars/ferrari-f8-spider-hypercar-thumb.webp?v=0.6.2": "d513a34cdf3a9e0a92d27cbc784485f59af437555cf37849d0c4089bd97cd443",
  "assets/cars/ferrari-f8-spider-hypercar.webp?v=0.6.2": "4c4411192f2bb7cf864610063220d29dd3daf19f64af0e01eb5e4db228f4e70f",
  "assets/cars/ferrari-laferrari-hypercar-thumb.webp?v=0.6.2": "bc24f45fb37b61f81acfb2443318d04dff49ed64d24ddd6d89fa11a5767591fc",
  "assets/cars/ferrari-laferrari-hypercar.webp?v=0.6.2": "6ff368bcece5a28cfb45da45a23721939eb61d77037cf56b772563e9670943bf",
  "assets/cars/porsche-918-spyder-hypercar-thumb.webp?v=0.6.2": "db903cb64424ac6092e8acf80f2f864653a402ddc60588d636d74cad533c4b03",
  "assets/cars/porsche-918-spyder-hypercar.webp?v=0.6.2": "c5803193b7b45ee868fb9fe6fa2f46024a46e07817cbd6d73c0293e7efb8b1ac",
  "assets/cars/bugatti-eb110-hypercar-thumb.webp?v=0.6.2": "f00ca49ac139ab34e0f0a4d13c79a4409bc0aeef927ac5eaa3629e1955ae0ec0",
  "assets/cars/bugatti-eb110-hypercar.webp?v=0.6.2": "654e11bf7e99c8eb22e40594205f10d3989507a13328ebdc559943e94831a3f0",
  "assets/cars/bugatti-centodieci-hypercar-thumb.webp?v=0.6.2": "5f28a22fc37cee0da5c962b11dd82a462c56e472198dc61d0a2bdf4bc9da9a59",
  "assets/cars/bugatti-centodieci-hypercar.webp?v=0.6.2": "70dbbf00d37798eb90c2e33de9acc137b2ce6da1d73f31512cdc422217b6347e",
  "assets/cars/koenigsegg-jesko-hypercar-thumb.webp?v=0.6.2": "b15bdd698fa274b11b2c81476a4b57b7ae69b19a48fe4c1468d94ce85e76424d",
  "assets/cars/koenigsegg-jesko-hypercar.webp?v=0.6.2": "cf2f120030b46e53abe38a0afe565dda8565013696f5cc93da03930bbcab1fb2",
  "assets/cars/hennessey-venom-f5-hypercar-thumb.webp?v=0.6.2": "a81a508cd3b078f39baed567b0c0a72ef8e1049c82d84887c23ab5c59216f6ac",
  "assets/cars/hennessey-venom-f5-hypercar.webp?v=0.6.2": "6781441be080691b2eebf55ea2268969f8a575e04412c3abd75fa621a3f85b7c",
  "assets/cars/bugatti-bolide-racing-thumb.webp?v=0.6.2": "92821ac2247424b6e0c54f78d57266597e001914480f661d6dcf644f43c53b63",
  "assets/cars/bugatti-bolide-racing.webp?v=0.6.2": "806359c0dcc7e9cab8fa83a140b800ae16c7d10682ac33802b311014d01785e9",
  "assets/cars/ferrari-f40-street-2-thumb.webp?v=0.6.2": "006cf0dedb7819da8d0d150cea38e1228f076d133d4f2c79b3e2d5941f07ddd5",
  "assets/cars/ferrari-f40-street-2.webp?v=0.6.2": "9b5ca7db01f123b63ee8053c9b1494f0d09623b95da6fa0287346e91feaf8ae3",
  "assets/cars/ferrari-f50-street-2-thumb.webp?v=0.6.2": "90be7b7a2cbb5f752faca4d984267815e1f0407683b201d5986c48d78e4afc58",
  "assets/cars/ferrari-f50-street-2.webp?v=0.6.2": "afec98028df8909bd6af9099e257e3848cf96dca39a03c8ede434efaa4c1b630",
  "assets/cars/ferrari-250-gto-street-1-thumb.webp?v=0.6.2": "2969bd28391448d6e4c7cbadd071dcea4bd2b983b859110243f72d9574699ad4",
  "assets/cars/ferrari-250-gto-street-1.webp?v=0.6.2": "821920225c8bbd848128517226e02a30a6b0054fbeb17402e940944854662064",
  "assets/cars/bmw-507-street-1-thumb.webp?v=0.6.2": "78631f023a82b8bf494d2ce276d548b83d3a797619f10cd5fdfd288d771f38e5",
  "assets/cars/bmw-507-street-1.webp?v=0.6.2": "9b64de8102830bcec96a85742e971a657b4913934d8d7d5e92657fdffa4d3608",
  "assets/cars/bmw-m3-2000-street-1-thumb.webp?v=0.6.2": "3becb7d20d9f5e8dce0ad1f0905f888c7fbe52920b20bdf30bd34c9e29b03207",
  "assets/cars/bmw-m3-2000-street-1.webp?v=0.6.2": "4a765a0cb1172042073ea0fba64c3ea288daacbdb6c55b885fc44efe1f534a33",
  "assets/cars/mazda-mx-5-miata-na-street-1-thumb.webp?v=0.6.2": "c038db77171d8a15d333d640139a6b32f8d57341dddfac39dcd39d0299095cbf",
  "assets/cars/mazda-mx-5-miata-na-street-1.webp?v=0.6.2": "853f6fa4793000dea2466937f8c9b66e958797b309a05de04dd82e554f1f3d16",
  "assets/cars/audi-rs-2-avant-street-1-thumb.webp?v=0.6.2": "9f9b79e653f84ad788034e71d771f3b210ce39498b060d488735a757e34ef859",
  "assets/cars/audi-rs-2-avant-street-1.webp?v=0.6.2": "e4baccd5c2e963538d8dccdbd5356253a6205da9dca61d1c59ac46111ff78a15",
  "assets/cars/chevrolet-corvette-1953-street-1-thumb.webp?v=0.6.2": "814b73f35cfab2dda1aaae65fa55446fe6b2f759c6085d1130e4c0455671992b",
  "assets/cars/chevrolet-corvette-1953-street-1.webp?v=0.6.2": "6a564ad9d7cd3e3c610ef5bc18cede482b77b11cc2adac42c751d88a4d17e457",
  "assets/cars/suzuki-jimny-street-1-thumb.webp?v=0.6.2": "c9ffee5e4c2942c9b3d485cef4709f74a89b3feb747704d9cced2af3723c54ec",
  "assets/cars/suzuki-jimny-street-1.webp?v=0.6.2": "e238a63072da0008f35b60f499dec7730aa15e378d3767aca5e3210b4ef33143",
  "assets/cars/lamborghini-huracan-sterrato-rally-thumb.webp?v=0.6.2": "5561aef2d5b868ec8e378076485f2c512a8fa53b4b6e02b7ff31aef5f6d5f848",
  "assets/cars/lamborghini-huracan-sterrato-rally.webp?v=0.6.2": "057c1cdbd5f7c39350eef1ab0aa9b807e23a004f25dda6205df6bb581757e02b",
  "assets/cars/audi-rs-q-e-tron-rally-raid-thumb.webp?v=0.6.2": "982e71d0209fd071297d4fb114b74835c2eb20af3160230be1f0a854b979c12e",
  "assets/cars/audi-rs-q-e-tron-rally-raid.webp?v=0.6.2": "13f339ebd94ec64c556a95bca4f1244c8b170c0e714be91d2b5614433bf2e611",
  "assets/cars/porsche-959-raid-rally-raid-thumb.webp?v=0.6.2": "a00eaf61329f9ee34429502358f4ab2b9e9a68a45169e1df45904fce56e181c8",
  "assets/cars/porsche-959-raid-rally-raid.webp?v=0.6.2": "aa41d9da35c1af8ca64c5cfe540b6848bcd8411725f0f8b340d2c431fad81b5e",
  "assets/cars/lancia-delta-s4-rally-thumb.webp?v=0.6.2": "638650339190ed8ce4741afd43d0bc00a17f3d53cb651f7d906d129d272ec799",
  "assets/cars/lancia-delta-s4-rally.webp?v=0.6.2": "e291227107507c5fd951fd96d6d863da21bc31e6e377a231a87add36a1316674",
  "assets/cars/peugeot-205-t16-evo2-rally-thumb.webp?v=0.6.2": "5e28487d84635d7607903b90061c97e78eb99b76eb005b610fbabff3986c04f9",
  "assets/cars/peugeot-205-t16-evo2-rally.webp?v=0.6.2": "564816429953118da43cf34f3a9bd9731470f0625d86a84db4155028a5389035",
  "assets/cars/porsche-taycan-turbo-s-street-2-thumb.webp?v=0.6.2": "7717ae9a52c5e99e29e8358f9ef1da14fa6f1827b2c9da628026fcf9078e0a90",
  "assets/cars/porsche-taycan-turbo-s-street-2.webp?v=0.6.2": "9a420d7267d35b5c2f3632000450bb7d55615b1dbc8a2e174ef8ec1672b5f3d7",
  "assets/cars/toyota-supra-a80-street-2-thumb.webp?v=0.6.2": "993e10d7d84681d26b399f19cd2dd78d79620bb78ff58db3cfb1c06327649b4f",
  "assets/cars/toyota-supra-a80-street-2.webp?v=0.6.2": "107132fcd3e91fe95bfa2239f0b25aabbd4f5766f1044db320cbfb0fa2007142",
  "assets/cars/nissan-skyline-gt-r-r32-street-2-thumb.webp?v=0.6.2": "77c2437810e946486a29ef5572f32ef81e8870725808ae49d17796af5b54ca6d",
  "assets/cars/nissan-skyline-gt-r-r32-street-2.webp?v=0.6.2": "491f1c0f5af2d5cdf85f359723c6e3b41df146c1c15543c0bc98513821514d7a",
  "assets/cars/bmw-m-hybrid-v8-no-20-racing-thumb.webp?v=0.6.2": "cb3eccb0eb6f5a394e27b2455e43043159afdb7c06b0b5e4697d2219cc69874a",
  "assets/cars/bmw-m-hybrid-v8-no-20-racing.webp?v=0.6.2": "ebf04f42b0937d5c891a8db1d74709a44f5cd7258ea440621ec41398089be8fd",
  "assets/cars/bmw-m-hybrid-v8-no-15-racing-thumb.webp?v=0.6.2": "b31009b51dadac34983d9c1fcc8832e467c090e9baabd3c64b41aaa17051edd4",
  "assets/cars/bmw-m-hybrid-v8-no-15-racing.webp?v=0.6.2": "a3a5cbb60c03f14a1aa21e8333fadd72280b3f239c747aebe4d4d055d1d1becb",
  "assets/cars/porsche-935-racing-thumb.webp?v=0.6.2": "ad9b8987d67981f03a40538da60f3f9d7dea384214fe262e587db73a706ce6ba",
  "assets/cars/porsche-935-racing.webp?v=0.6.2": "2999b7ed00bbadf1e49f5767bc8d8bc7dc951f9fc4296dafcaf2398981b837c5",
  "assets/cars/volkswagen-electric-r-racing-thumb.webp?v=0.6.2": "f4394c254908e800aa7915f281e2cc3a12933b926c5888dffa1e001254c94cff",
  "assets/cars/volkswagen-electric-r-racing.webp?v=0.6.2": "dbac94f3c623db084b16319ca468080e05d83b64737def576c1129f4baa13c43",
  "assets/cars/alfa-romeo-giulia-gtam-street-2-thumb.webp?v=0.6.2": "fc7267b0a24196dc13e223ee0452342a29de5eca7e4f5a63fad8a2893faf9b96",
  "assets/cars/alfa-romeo-giulia-gtam-street-2.webp?v=0.6.2": "e61cf14ec04ecb83c44040cd83631894e3096dec6db79cbea49c2e31f9fda139",
  "assets/cars/cadillac-ct5-v-blackwing-street-2-thumb.webp?v=0.6.2": "e4f68a86822e2304ad24fe9fab43f0832b486725a4286a846acd4e302e1321a3",
  "assets/cars/cadillac-ct5-v-blackwing-street-2.webp?v=0.6.2": "f3836228521711ad6cd890ade20cb96186675d951521efc6d3f594765480d337",
  "assets/cars/porsche-911-carrera-rs-2-7-street-1-thumb.webp?v=0.6.2": "c02d0aea551cd8f3e04c0c8edd692d9870901c0f40df159ce725116cafe6e2d4",
  "assets/cars/porsche-911-carrera-rs-2-7-street-1.webp?v=0.6.2": "0c954b285f3c9a6e662004d22dcae1916174612ffa5a164aaec8c997dcfbcfaa",
  "assets/cars/honda-integra-type-r-street-1-thumb.webp?v=0.6.2": "ea729731e7e0249b26ad56c8c969f1c3b851b2ea70fd48b57383285f99bd5f61",
  "assets/cars/honda-integra-type-r-street-1.webp?v=0.6.2": "b16d1e923dbebb9238699b9aba38f04b979eb053e064a4d9216bb5994e901000",
  "assets/cars/red-bull-rb18-alpha-gp-thumb.webp?v=0.6.2": "d1772f442f567a9a4814022e7d3a2fc46bfb002f5b2e1f531fc3a6b183e6041b",
  "assets/cars/red-bull-rb18-alpha-gp.webp?v=0.6.2": "4f9c8430655a09e151470146aca3fa5ffd5a7fbbdb10ab61fafe0f2990d1db5b",
  "assets/cars/nascar-next-gen-toyota-camry-cup-car-thumb.webp?v=0.6.2": "210388fd718e735290f0c297ca4524357c1f80d98b1a465dfc5a1447ae9d26c1",
  "assets/cars/nascar-next-gen-toyota-camry-cup-car.webp?v=0.6.2": "07dda1ccccb79b520d6f66421ea9c8aa2b89eaf528cf1f13ef51f5fa0782ddd8",
  "assets/cars/dodge-charger-r-t-hemi-demolition-thumb.webp?v=0.6.2": "41d72f803844adc663f2e29c7c3452e8001c3f57491e7c22f71bf4261ff85242",
  "assets/cars/dodge-charger-r-t-hemi-demolition.webp?v=0.6.2": "cfd2918c126ab6085ac901effcd38ec1f43bd4120b14c311d5943b7874e039c2",
  "assets/cars/dodge-viper-srt-10-gts-dragster-thumb.webp?v=0.6.2": "7a2f7475036c6110a16f2f62b386584815cdb601a1a1ebdcaa8da4fa73024017",
  "assets/cars/dodge-viper-srt-10-gts-dragster.webp?v=0.6.2": "be67a61efcc5c37432fa18a6a652151c09aaf9cb8dd9865a2d560892576f5193",
  "assets/cars/noble-m600-hypercar-thumb.webp?v=0.6.2": "a0552bb2b4a2ce2bc7619dd445cacbbeb3ab508b9da6eef2f08041be2b309260",
  "assets/cars/noble-m600-hypercar.webp?v=0.6.2": "8923df39c8da0d95692e8dd41e59aceb0f970b0db145a1a93f2047ed04f3bfb0",
  "assets/cars/dassault-aviation-alpha-jet-jet-thumb.webp?v=0.6.2": "6092f4bb9cb8d5d511355d1f25521c8f04a7728729847fafbd29fb5444a366f6",
  "assets/cars/dassault-aviation-alpha-jet-jet.webp?v=0.6.2": "644bf896a1d5564e190104999cd7901869ddb0a28e9f1b7a0348613e42bcd85b",
  "assets/cars/dassault-aviation-alpha-jet-red-bull-ed-jet-thumb.webp?v=0.6.2": "0306116c1416da6d92f6ec6d6a3a728db3448903343468e89d088f603cfcc416",
  "assets/cars/dassault-aviation-alpha-jet-red-bull-ed-jet.webp?v=0.6.2": "2d9d0f1575cfc33e9bf9ac09f5c9d2862b91cbf8e2f68f90b363035cc3949f0b",
  "assets/cars/north-american-p-51-mustang-plane-thumb.webp?v=0.6.2": "bea411e0596df52a190dc427cea2c9fa27b24724ee813fe24385b717bb7135ab",
  "assets/cars/north-american-p-51-mustang-plane.webp?v=0.6.2": "134b9080e71d8c9da49189889b19e29e7a080ced319f3528065d2cd07881edef",
  "assets/cars/chevrolet-camaro-ss-thumb.webp?v=0.6.2": "b87cd89ba3d875efc1a1955289beca6487f08df8e68fb52a6f1442b1e157d9a6",
  "assets/cars/chevrolet-camaro-ss.webp?v=0.6.2": "41d8a918cfa0cb21032b108e03c71f2beb00122995f184307a1c64ce5175a8fe",
  "assets/cars/ariel-nomad-rally-raid-thumb.webp?v=0.6.2": "8e1403d6a079e3c6f3c6d82520c709057776836968ca7bec5b718f86791b8852",
  "assets/cars/ariel-nomad-rally-raid.webp?v=0.6.2": "41bc52a35a4b9327ecf70be301226f299f78c5b3e143c953f519ef2425085dcd",
  "assets/cars/nissan-skyline-gt-r-r34-rally-raid-thumb.webp?v=0.6.2": "c1033d6442490006d0dc8ed84c175d097bc9b3cd66d3aea9be1def97906cb7cb",
  "assets/cars/nissan-skyline-gt-r-r34-rally-raid.webp?v=0.6.2": "2ef8f13800ad04a518abc00f05f1e66b89031dd0f2ec3a6c65cdf41e7639997e",
  "assets/cars/suzuki-jimny-winch-edition-rally-raid-thumb.webp?v=0.6.2": "94aa35c2148b6e19733c3539221ced1c38f28bbdd2abec6d39237a0828ff22f2",
  "assets/cars/suzuki-jimny-winch-edition-rally-raid.webp?v=0.6.2": "ee7944cb08cec50ec460a999f4bd58d50682aecc2c2795cf479bc4425d5a2b1e",
  "assets/cars/apollo-sport-hypercar-thumb.webp?v=0.6.2": "f21711660a39a3fe85244e35092f8631ade493f7fe3eb5c59f7a2e9bb405f934",
  "assets/cars/apollo-sport-hypercar.webp?v=0.6.2": "d617f072598af3cba7bd318eff429e2a8fb6a979284f78259980b81a7f3d8e09",
  "assets/cars/delage-d12-hypercar-thumb.webp?v=0.6.2": "d54f1573b1ecefaa1d52a97ba10550528524c6c96ef205d84dbb81e89e493ec6",
  "assets/cars/delage-d12-hypercar.webp?v=0.6.2": "69dc5f58aad0f8e9d656a8508437ca0aa747626d16ef12a6ee5178332ddcc3ef",
  "assets/cars/mclaren-765lt-hypercar-thumb.webp?v=0.6.2": "9d1311b0d61cf905ab06157f202c70b60877b76a9cae61ac4bbab16d474fb76e",
  "assets/cars/mclaren-765lt-hypercar.webp?v=0.6.2": "f2f3086ecf825c34eaa0bd02fff2f9872c8a7bc2f60e02d46a1f9aae5a994b28",
  "assets/cars/porsche-911-gt1-strassenversion-hypercar-thumb.webp?v=0.6.2": "e732dac178ed688596bea4922dd82595d7ec9fa9a5bb9980feb1b859319c235d",
  "assets/cars/porsche-911-gt1-strassenversion-hypercar.webp?v=0.6.2": "e737931c44f4ae3731af861c882fe4de2b141a9153a01ebb102d4a72b9458137",
  "assets/cars/touring-superleggera-arese-rh95-hypercar-thumb.webp?v=0.6.2": "4898ee82d00d50987e53bc0ad37f45900ba7dfb79c1524d4c5fdf47106d740e7",
  "assets/cars/touring-superleggera-arese-rh95-hypercar.webp?v=0.6.2": "977b77797afa4701ce3c3bdb7201a27e94060293f9d5d8867f286e445571f7a0",
  "assets/cars/alfa-romeo-8c-racing-thumb.webp?v=0.6.2": "a7b7e77e4eca33ab4c210c4da7667092218ef5cabee59b7de2c4bfbba7720fd9",
  "assets/cars/alfa-romeo-8c-racing.webp?v=0.6.2": "d68f683d711515f70268169a9e9a7e0093bfa90cd1662a14bffe6281de712dfa",
  "assets/cars/bmw-m6-gt3-racing-thumb.webp?v=0.6.2": "8570af816305265d97ec1a40e757bdb046ce0fb7ac925c69258a8e9156f81b56",
  "assets/cars/bmw-m6-gt3-racing.webp?v=0.6.2": "bf7da7c3315fb496ea251a774a45401eb47a053da3d7394300a4dbadd64ef475",
  "assets/cars/bmw-z4-gt3-racing-thumb.webp?v=0.6.2": "4111fb7a0caffb973d5a2cce7b4552a4a5f15a40285eb025d6240f235e2de59c",
  "assets/cars/bmw-z4-gt3-racing.webp?v=0.6.2": "ad60a93584a1e47782e20d454e2ae2a0de4d67a09c0d55aca869308059288d34",
  "assets/cars/ferrari-f40-lm-racing-thumb.webp?v=0.6.2": "164b2175543b9be550677bce13e785c425feb54cd4f4fac34c46d0169c03c676",
  "assets/cars/ferrari-f40-lm-racing.webp?v=0.6.2": "c2d3d6cea17e40e93636d31d6f8c5782fb1c3195a4900607d1edad2a3d85c336",
  "assets/cars/ferrari-fxx-racing-thumb.webp?v=0.6.2": "48bbb3491e33f3d375a306e7a345eb53a3080ec268be3cb1e3922aa949a5e5b0",
  "assets/cars/ferrari-fxx-racing.webp?v=0.6.2": "14efd7f81328c98d852790216c66605ad8d210bb741a0b12b5ad3d19ed74061c",
  "assets/cars/mini-cooper-s-countryman-all4-rally-thumb.webp?v=0.6.2": "dd0ec94c9fd6dcb27c33f49403d4bdd81eee559f7396bac61039a5b9d4bc6edf",
  "assets/cars/mini-cooper-s-countryman-all4-rally.webp?v=0.6.2": "8ead22025294d7925c640311a6efe1eaeacb69201611d915c8c99935599fe43f",
  "assets/cars/toyota-tacoma-rally-raid-thumb.webp?v=0.6.2": "2e2ca365197222271d8d66edeedc2f7cc243cd52da88314bfe848a5871dce9fd",
  "assets/cars/toyota-tacoma-rally-raid.webp?v=0.6.2": "a5ebdedeb6d4a34424527f9b76d599c2f1110c9695ac859fb4780c25a7c95fd7",
  "assets/cars/honda-civic-type-r-red-panther-ed-street-1-thumb.webp?v=0.6.2": "6a576337b3bef38fb9269193021f3c8e408bb3fcf20d074b566298e847129d6a",
  "assets/cars/honda-civic-type-r-red-panther-ed-street-1.webp?v=0.6.2": "b641843f24d53fe6917fe7bdab833eb13d61e571314c869138284b25ee5e343a",
  "assets/cars/aston-martin-vantage-street-2-thumb.webp?v=0.6.2": "608f89b3846edf9c0080eea2da13ff85241eb73bdb97a5f5a2c0b9338bfa6f7c",
  "assets/cars/aston-martin-vantage-street-2.webp?v=0.6.2": "9f89487d57552e72d960f7c3c3168f6b0e5877d10afefb543c871de8e977edbd",
  "assets/cars/ford-shelby-gr-1-concept-street-2-thumb.webp?v=0.6.2": "8a6957bd1ca6be58a3f8f3d37e06efd9d2d12a1e5a57ec3fe1a4c3012ff5259b",
  "assets/cars/ford-shelby-gr-1-concept-street-2.webp?v=0.6.2": "124616158cab64eb060437d979c1fbc1e9493b9cfc010aeb1e784b744eccc984",
  "assets/cars/apollo-project-evo-hypercar-thumb.webp?v=0.6.2": "3bf1f00f99cd90a07317dc6f7ab1f0978aa258bf6a7cd3a1877225aa3e96763a",
  "assets/cars/apollo-project-evo-hypercar.webp?v=0.6.2": "9d8c4d1aea0d8e3b72e7145c20f8ef202b6206d8d12443696346dacbca391654",
  "assets/cars/bugatti-chiron-super-sport-300-hypercar-thumb.webp?v=0.6.2": "6ef8ff670ed299da7d06df83f7f9caefedfb70024cd1297fcd607683cb91825e",
  "assets/cars/bugatti-chiron-super-sport-300-hypercar.webp?v=0.6.2": "f5f64a840fb398e8c4f59d113a741dadeb38532c723aff82cd219cb42efbdabd",
  "assets/cars/chevrolet-corvette-c7-zr1-hypercar-thumb.webp?v=0.6.2": "eaa55040fd066128c8112fe8db42313c857c0ec846fdcd25dd56e1033b517e2c",
  "assets/cars/chevrolet-corvette-c7-zr1-hypercar.webp?v=0.6.2": "b2a508a19a1d32251f079eb1f365a8881ef64441d0cdc2e8e54c52469e0f2a96",
  "assets/cars/ferrari-12cilindri-hypercar-thumb.webp?v=0.6.2": "6b4f5a43e2cca5aa9708681aa9fe42a594505df9f2007c79c3a33ace40d6e87a",
  "assets/cars/ferrari-12cilindri-hypercar.webp?v=0.6.2": "eed5625f96d295ad4e2b02f4599e9b94c29dfc1a059d9af0d610a7b4b5df6127",
  "assets/cars/ferrari-f80-hypercar-thumb.webp?v=0.6.2": "9593dab8116b5df54cccb4ae8c0dbe66ac1d484066213f0fe87ce0fd8521de15",
  "assets/cars/ferrari-f80-hypercar.webp?v=0.6.2": "b8d9089360f5f76bcc1baee7b82c227014bbb666772b9dc3a79981e0f2068f02",
  "assets/cars/koenigsegg-one-1-hypercar-thumb.webp?v=0.6.2": "f5baa7f407efec1fbfdfe70ca7c427d024024b25f8f198bd454c280ab37567d8",
  "assets/cars/koenigsegg-one-1-hypercar.webp?v=0.6.2": "393bcc26956b9735a34e42ccf016b8a8e14c3feecd745795c7fab8eb3f9c0e55",
  "assets/cars/koenigsegg-regera-hypercar-thumb.webp?v=0.6.2": "ed78aa307a96816745c1204a8a35b73766725cef067898a9757b6321bba11f34",
  "assets/cars/koenigsegg-regera-hypercar.webp?v=0.6.2": "1c33039a53be10f301ffd73500a83922db18c346048f11ac5a2fddf0aafd5742",
  "assets/cars/lamborghini-centenario-roadster-hypercar-thumb.webp?v=0.6.2": "a2952d3ab7517f66366edc81aa1220f34359467c5d93fcc157ea0fe054546fb0",
  "assets/cars/lamborghini-centenario-roadster-hypercar.webp?v=0.6.2": "0228656a3607023ad44380694a4ecd12f5d7d7f832ede191591dbdc13bb4fb25",
  "assets/cars/lamborghini-temerario-hypercar-thumb.webp?v=0.6.2": "d588e03817e2d21439b60c89bc61975e1021978302f1a4fbb835a7f16ec35aba",
  "assets/cars/lamborghini-temerario-hypercar.webp?v=0.6.2": "b6e89f3a291321f3f9b51beb14c0260bd0e3d502bc43dc19f59cf42dcb84f350",
  "assets/cars/maserati-alfieri-concept-hypercar-thumb.webp?v=0.6.2": "706ee9500c536546e00b3595900586087e379b674cd1d3fa17524f977999e1e8",
  "assets/cars/maserati-alfieri-concept-hypercar.webp?v=0.6.2": "ac29532b7d7eb154e55ce2d956da817af16d740c2758ac19e129e02e5d444a97",
  "assets/cars/mclaren-12c-hypercar-thumb.webp?v=0.6.2": "84df17acb807b82a2e4040fc0a6291749a360ff31785c9ca84567472e1c85afb",
  "assets/cars/mclaren-12c-hypercar.webp?v=0.6.2": "8246c3126db55e98a72811ba1b67930e072f96667c43f506c7912604d91b1cdd",
  "assets/cars/porsche-919-street-hypercar-thumb.webp?v=0.6.2": "3193ef55398045a8d63c9801e56201214a4082e4c6f8fd0df9cd1b56bd33edf0",
  "assets/cars/porsche-919-street-hypercar.webp?v=0.6.2": "8f52db2f9ac7898e85119ce337919460e9572f43486e593da3da53cfce3ec2fe",
  "assets/cars/w-motors-fenyr-supersport-hypercar-thumb.webp?v=0.6.2": "150c91bfd3d3889863bc31a8a18e9f2bdc6cdd5ede7ff68faf48d5788041a906",
  "assets/cars/w-motors-fenyr-supersport-hypercar.webp?v=0.6.2": "bc96742125467183e941e4d0ccc65a50092bf64c7d803c12b3e88c86344733d9",
  "assets/cars/zenvo-aurora-agil-hypercar-thumb.webp?v=0.6.2": "f08844f293c36b500f9602ceba52183e172a1169e593490ebd134448dab4b827",
  "assets/cars/zenvo-aurora-agil-hypercar.webp?v=0.6.2": "e1aa644c56c331ecdb87ffbd654f49b79cb2f2ff13e4f56bf213fda545639e8c",
  "assets/cars/alpine-alpenglow-hy6-racing-thumb.webp?v=0.6.2": "390eb2bbed315695380437a9a23c4251e3678110989668c9b5d35d061825e3e5",
  "assets/cars/alpine-alpenglow-hy6-racing.webp?v=0.6.2": "27ba4ccf9a4d12804e032344b8fad4b3513ab3c580db459419e00a98f2019179",
  "assets/cars/audi-s1-e-tron-quattro-hoonigan-racing-thumb.webp?v=0.6.2": "c9ff7afd46c321ff19dd01e600b6577b568e249df4f2d4654687ee4ff66b5dea",
  "assets/cars/audi-s1-e-tron-quattro-hoonigan-racing.webp?v=0.6.2": "b41e880085263373b1de2f364ac72cf1da7475e0fa3d64b0932232ccf065ca85",
  "assets/cars/bentley-continental-supersports-racing-thumb.webp?v=0.6.2": "5080e6a7298f1284d547367d5b85292d69841be922af2b1ce230491bdfc4c5b3",
  "assets/cars/bentley-continental-supersports-racing.webp?v=0.6.2": "c0458f7128d12b398649d1a89d4eb4fa70fa43322227ddd3cd87645b4096318f",
  "assets/cars/bmw-3-0-csl-racing-thumb.webp?v=0.6.2": "1c6bbf6bfe5ea9be8e867e8a8d05a91fb9ed298c7b4a144e71e1610a7a9ec40a",
  "assets/cars/bmw-3-0-csl-racing.webp?v=0.6.2": "e259388291e4f096f98d2a8bf5fc999328a2860972b19c84164277eac693854a",
  "assets/cars/bmw-m-performance-m4-racing-racing-thumb.webp?v=0.6.2": "2d7815c8d1a72da5fe22f3c3f4772895654ea73291550bd5a7b073246b9c202a",
  "assets/cars/bmw-m-performance-m4-racing-racing.webp?v=0.6.2": "4c8b202f68c5a0d57b5eaa1ae0075ce05b9667c113bdaa0c6c6b38e5a8ea9eb1",
  "assets/cars/bugatti-vision-gt-racing-thumb.webp?v=0.6.2": "9a2dc76b16d561b3da458dd0995ace32503963f744a1a0933edcf850a42341a3",
  "assets/cars/bugatti-vision-gt-racing.webp?v=0.6.2": "34b1f7fbf7c2fcb8ea4faabe1687d519e5dff8653c877c9188ae9e8a0b3d05a1",
  "assets/cars/ferrari-599xx-evo-racing-thumb.webp?v=0.6.2": "600521c07a26f42a7244ca00857796f84ecaba77abab4ff5e9be15a8186fd25a",
  "assets/cars/ferrari-599xx-evo-racing.webp?v=0.6.2": "682cf33299916459cc822b9236ba9c7b8162667dd6cecea6c3d5341afcab8ad1",
  "assets/cars/ford-gt-le-mans-racing-thumb.webp?v=0.6.2": "33e25c2245b38c90fc01530b8ed6580b1f740e4ffda6f9abf3732fa8e3b26d06",
  "assets/cars/ford-gt-le-mans-racing.webp?v=0.6.2": "8ec5f7e027ae0e82c6b81d54be76881b42bc2e588689b1db64e37560d267b752",
  "assets/cars/gordon-murray-t-50s-racing-thumb.webp?v=0.6.2": "423ab6edc339f97d290983f1b7b9803a400e3ef2d85716ba03eb819b4320b383",
  "assets/cars/gordon-murray-t-50s-racing.webp?v=0.6.2": "413d620c3da8ba0e90562cb73feaf36d0508e222cc69bab78b5f0bdbb10399c8",
  "assets/cars/ktm-x-bow-gt2-racing-thumb.webp?v=0.6.2": "4e665e02c71f2e40b18da3111b6c2974db5cc38242a7020e9b8c2e2e768bdf37",
  "assets/cars/ktm-x-bow-gt2-racing.webp?v=0.6.2": "db6545cde2a257962ca879192cfc3c709f8be278b45a9fd3092bc7da8c5627d2",
  "assets/cars/saleen-s7r-racing-thumb.webp?v=0.6.2": "05509720c0a8c10dd2528b624bcb35ba01c813f3a7e47d767384b70f16a41ce8",
  "assets/cars/saleen-s7r-racing.webp?v=0.6.2": "ba93dc1dd56f053f27b9dcd38273245385d239e518f358f1e8fdccce696819be",
  "assets/cars/citroen-c3-racing-rally-thumb.webp?v=0.6.2": "c71748e0f561ff67b394397f69946726f6c364e6ef28d82dd25ebb899c82f4fc",
  "assets/cars/citroen-c3-racing-rally.webp?v=0.6.2": "591c739ee12592295b32013acb53b29f4fd8c2863f23ac11e8a4ec2b3a4cc165",
  "assets/cars/ford-focus-rs-street-1-thumb.webp?v=0.6.2": "350b87695b257385ce30fb13965d5c5229833b11923b51f3a8026c170711d713",
  "assets/cars/ford-focus-rs-street-1.webp?v=0.6.2": "d4cc661562846be1263b40c0fdbcc23b7a30547c3553a8c4666d114e39b03860",
  "assets/cars/volkswagen-golf-gti-1800-street-1-thumb.webp?v=0.6.2": "a3d1e920c2766d4b3c55487ab82bc9bdac013802d21f37c507005a2f3ead2fa4",
  "assets/cars/volkswagen-golf-gti-1800-street-1.webp?v=0.6.2": "3cc627aee39ff1b1460bb079a1ffa6a7f37d1abe2e923ac85009db69090c1e5a",
  "assets/cars/bmw-m2-cs-street-2-thumb.webp?v=0.6.2": "ff353139d14f8def4400c343e35606a57f60bb7cce0ba7decbae4ffb5402cab2",
  "assets/cars/bmw-m2-cs-street-2.webp?v=0.6.2": "9e14d1b2939c64ca42abfc2752a540366ecd3d55230af1470beb6e8bcf6c6d84",
  "assets/cars/bmw-m3-cs-street-2-thumb.webp?v=0.6.2": "64a5bdd65163613bdd2c20e60d722c2afeb0789876e1af7b83f8413a925df4c9",
  "assets/cars/bmw-m3-cs-street-2.webp?v=0.6.2": "fcfa4b295120f5c7708ad9d37db094044c150d809f27079f4778f125134d0d26",
  "assets/cars/bmw-m4-csl-street-2-thumb.webp?v=0.6.2": "4da3d8c7d36ca6f575035dc76d9ac8e57ac423a8d0f1c5ac57ee713f8274f009",
  "assets/cars/bmw-m4-csl-street-2.webp?v=0.6.2": "e2a47c83d8cb12ad57ec2f2a569fca55a868756ed555c9e33cdf6315454e95f2",
  "assets/cars/bmw-m8-street-2-thumb.webp?v=0.6.2": "8ee53c18794982086bb969c66643e397e0fcd69c086d1fb5510c0e771c1ad282",
  "assets/cars/bmw-m8-street-2.webp?v=0.6.2": "17ddc18ec4d71907601fe3c1dd88b7039f9cf946d892d15fcdf4f2d5247a5464",
  "assets/cars/bmw-z4-m40i-street-2-thumb.webp?v=0.6.2": "c5c7b097e48207544ab5fb28d122e86aa07fb175e3305b73dca79ebc43f3f662",
  "assets/cars/bmw-z4-m40i-street-2.webp?v=0.6.2": "73446b1c14be92632e9e783b71909c8866bbe9a8b288adc13486dc9f69241738",
  "assets/cars/chevrolet-corvette-zr1-street-2-thumb.webp?v=0.6.2": "ba36f792ca22fae62dd06dac46f64eb58586a22f2cf6a16b228dfa82eed05908",
  "assets/cars/chevrolet-corvette-zr1-street-2.webp?v=0.6.2": "8e0c22dd06937fe6d21bc3197703e4069a06643556b607fbeb992997c7ed6f23",
  "assets/cars/pontiac-gto-the-judge-lapmaster-se-street-2-thumb.webp?v=0.6.2": "b43f242ecec51773d985e06a827d5ca78ad9785e98d210472004d81e9dadedc9",
  "assets/cars/pontiac-gto-the-judge-lapmaster-se-street-2.webp?v=0.6.2": "2d5a2525e9cd22d5cc0cc1e628a8ce9626b2ad25ee783bf8d58152fbf9f50d17",
  "assets/cars/porsche-911-gt-993-street-2-thumb.webp?v=0.6.2": "8cf97815284af7b94bfc24340634f97cab6c94df9359823af962f9f392279009",
  "assets/cars/porsche-911-gt-993-street-2.webp?v=0.6.2": "e835b0ba5a4ee7501385f7d19a9af696c1124574a14414c515abc293df7474f4",
  "assets/cars/porsche-911-gt3-rs-street-2-thumb.webp?v=0.6.2": "a8fbb902bf9cfd521117d1b52bcef5c49c518615ab4ef64d9446555afb176fed",
  "assets/cars/porsche-911-gt3-rs-street-2.webp?v=0.6.2": "a6ce0e06036e120a5424f6497bb3d34859f57fac30028afc40f3563885e12a3b",
  "assets/cars/porsche-928-s4-street-2-thumb.webp?v=0.6.2": "718f11664088eaefeef452c53e45c88e71127c99259fae9223c3744526c76127",
  "assets/cars/porsche-928-s4-street-2.webp?v=0.6.2": "961486cc997f1e45fd2919136e1ddef95fa84f9c192c29093b75c47643ed93b2",
  "assets/cars/noble-m500-hypercar-thumb.webp?v=0.6.2": "34f2ed93d201e23d38e92854bedcf194019ede2f6abb26b4c0d366012ef88928",
  "assets/cars/noble-m500-hypercar.webp?v=0.6.2": "5c7a08d22dab6fd94574e60ac12cb73cb6f99e65ce3f52ad13a80185399382dc",
  "assets/cars/lamborghini-gallardo-lp-570-4-super-trofeo-racing-thumb.webp?v=0.6.2": "b6c06f492feffb4fbc600043c585350ea1a805d7857314fc5e9e7a0a4a135205",
  "assets/cars/lamborghini-gallardo-lp-570-4-super-trofeo-racing.webp?v=0.6.2": "1c32f8746a96dcae7d8d7330a10d4c895204fb8ebba7f42df895603837b23e37",
  "assets/cars/ford-mustang-mach-e-gt-street-1-thumb.webp?v=0.6.2": "7ccd526fca4b5365155c5562d08ff3ad817e18ade69d209c5dfb65dd63556f11",
  "assets/cars/ford-mustang-mach-e-gt-street-1.webp?v=0.6.2": "570117540e8d070d408e12f988b30e048b1fdb05acb5c678c60acfd3c2679044",
  "assets/cars/ferrari-gto-street-2-thumb.webp?v=0.6.2": "9f2ad77604ea55d4f5e7a6713064252f7c0a3fceb22bf7e2b0b02dee2afc44b9",
  "assets/cars/ferrari-gto-street-2.webp?v=0.6.2": "53d2d18f266b38f340e08c96af446b170e6aa7842a75408479f8805df499fdf9",
  "assets/cars/lamborghini-huracan-lp610-4-street-2-thumb.webp?v=0.6.2": "24d8d326e78e0aba6c5b1725ba10223c6575a9c88186f4b29f3a5f9963179060",
  "assets/cars/lamborghini-huracan-lp610-4-street-2.webp?v=0.6.2": "0aeee84cf084797955890b7cdd43d580f1f589a046115f1147dd05ba2d5e85dd",
  "assets/cars/bugatti-tourbillon-hypercar-thumb.webp?v=0.6.2": "012f6301f0b416a6101d46aca9394288ea26ad87704d4742a0162212a72c1ef0",
  "assets/cars/bugatti-tourbillon-hypercar.webp?v=0.6.2": "ca011099377c65d702592fdd2d2ce00e5ed530e0b29c4c28ab368d109c2018dc",
  "assets/cars/lamborghini-fenomeno-hypercar-thumb.webp?v=0.6.2": "6608d85f584bccbac02041601eb2553087018afdfd1e3b887b310d5246650e62",
  "assets/cars/lamborghini-fenomeno-hypercar.webp?v=0.6.2": "029fb4b5de573a48a29d25702f0bd9c373fb5511ce5e195815084df94538ed15",
  "assets/cars/abarth-500-monster-truck-thumb.webp?v=0.6.2": "d83576f91e0a999c0861063547cf2523a339e23bb7bcb23c7090b49c180db4e8",
  "assets/cars/abarth-500-monster-truck.webp?v=0.6.2": "f6f9f03d500c9b35427f04719b7f3add5c394f4b7f8289b575331ffd70264cab",
  "assets/cars/delorean-dmc-12-monster-truck-thumb.webp?v=0.6.2": "e9bfae3696b3f9fd54ec328a9fdae785cf9b925880245b3e3906cac640d2a663",
  "assets/cars/delorean-dmc-12-monster-truck.webp?v=0.6.2": "2a82b1f85941436c1fc37f4510acf097340d9d09984c349589ef6444176b1081",
  "assets/cars/dodge-challenger-srt-8-392-monster-truck-thumb.webp?v=0.6.2": "be7e71be19095d565405a68537435bcedadb5d1ec8b698e9fcc70bfc1d7eba82",
  "assets/cars/dodge-challenger-srt-8-392-monster-truck.webp?v=0.6.2": "c0b45dd6c97dcceab62520f3fa5a93cf635d0418486bdcad64e80a7d4de717af",
  "assets/cars/ford-f-150-raptor-race-truck-red-bull-ed-monster-truck-thumb.webp?v=0.6.2": "e6ef4af6e088c7e35c1aa79552005b88d4897d57e9cbdbd85e143cde5a7ba3d7",
  "assets/cars/ford-f-150-raptor-race-truck-red-bull-ed-monster-truck.webp?v=0.6.2": "c19d460911d669df08aac60401a1d90990f9625b8a5bf22bba782de502ce9951",
  "assets/cars/ford-f-150-svt-raptor-monster-truck-thumb.webp?v=0.6.2": "287522743f92ac160c267d58c28758dd8314da0eff5dc4e4ae9a879a3da72158",
  "assets/cars/ford-f-150-svt-raptor-monster-truck.webp?v=0.6.2": "e70a67d53d4e792d121355c1993ee9785707816c5aefc00cd3d8151a93ca1252",
  "assets/cars/ford-mustang-gt-monster-truck-thumb.webp?v=0.6.2": "1624c35c1963ea17f2cb24d7a6b2f750f5d6900d039807cbeee6a10dd4214a6d",
  "assets/cars/ford-mustang-gt-monster-truck.webp?v=0.6.2": "b926006b986844229991c012b0430dee463930f82ea90685b6739384a19d161e",
  "assets/cars/hummer-h1-alpha-monster-truck-thumb.webp?v=0.6.2": "625665f4378664c435b0f8c370912d359f8d0973530fd861480953b383ba8946",
  "assets/cars/hummer-h1-alpha-monster-truck.webp?v=0.6.2": "7b32e5a6fc2e038d75650c1d01739240ecdcba4f9343093c803b60ed3241c411",
  "assets/cars/volkswagen-kombi-high-school-edition-monster-truck-thumb.webp?v=0.6.2": "455d85b450a6ab59dd2996c971e011a1516c8fec1e26652bd17ce30b13fde26b",
  "assets/cars/volkswagen-kombi-high-school-edition-monster-truck.webp?v=0.6.2": "39b7da70e375533bc5283da9412fc081b05abaf353ce757fc4474dd7d0fdf3e4",
  "assets/cars/pilatus-pc-21-plane-thumb.webp?v=0.6.2": "052ecb82a560699664b8b3b0c46446ccf8fc8a6a416750feebd96528c84de91c",
  "assets/cars/pilatus-pc-21-plane.webp?v=0.6.2": "e1a1d327eefa7ad5d0e6185d55832e773fdd4e53709014d36045deae49fbf66b",
  "assets/cars/koenigsegg-ccgt-racing-thumb.webp?v=0.6.2": "3b438ae83d3db8f3ca82fc7cf0351cc5f67a7766f55741c043e275c6c7c44e8a",
  "assets/cars/koenigsegg-ccgt-racing.webp?v=0.6.2": "90c439d1c9e621ff49fa0d8441003b89f55f9e2f960687a12ebc7628c983799b",
  "assets/cars/audi-sport-quattro-s1-pikes-peak-rally-thumb.webp?v=0.6.2": "631652cd4086f99e814d013c144a2eebcd672318caf1f0706ac459236ef87cc3",
  "assets/cars/audi-sport-quattro-s1-pikes-peak-rally.webp?v=0.6.2": "a062ab9628e5847b93508883dfaa4d3eb4f1941b40ea5b8d0e4c7bb3ea05a388",
  "assets/cars/lancia-delta-hf-integrale-street-1-thumb.webp?v=0.6.2": "d77742b6c200ad3994ecaf6dfc4708bceda761e41087df0b8d550e75f8e843da",
  "assets/cars/lancia-delta-hf-integrale-street-1.webp?v=0.6.2": "f48bc65fe1241a843e6b6e410b92c457d28160cb58ceb55a0e204d18b88899e1",
  "assets/cars/mazda-rx-7-turbo-10th-anniversary-street-1-thumb.webp?v=0.6.2": "7a320881336e8071c86ab50ab72fe11f7067ce78d26f74680ce391c2e4c5126d",
  "assets/cars/mazda-rx-7-turbo-10th-anniversary-street-1.webp?v=0.6.2": "cb9c1143dc808e2efe040ef5af684d8d04d9f8d62a721960a51dbb67e439541c",
  "assets/cars/mini-john-cooper-works-gp-street-1-thumb.webp?v=0.6.2": "5eb60481eb289473bf75a2e38c17b065a7b4679d166beebd6a013b05cdac42aa",
  "assets/cars/mini-john-cooper-works-gp-street-1.webp?v=0.6.2": "7bb6a12da99e50d3f5b6363598806e492cfcd965423f74da8c91514ec3ec384c",
  "assets/cars/bmw-m2-street-2-thumb.webp?v=0.6.2": "ca3f020c7bf5b8c6adc9d2df40e4075b969b6697704dce234da116d3f5df7ba1",
  "assets/cars/bmw-m2-street-2.webp?v=0.6.2": "c47050f72412f851a7855c5f4a8573f0df21545dee3dcce05ea7c1fe6c2963c9",
  "assets/cars/ktm-450-exc-robbie-maddison-ed-motocross-thumb.webp?v=0.6.2": "88d4d602456a38dcfa181bd754b44aae70405fd02b7062b2f98bd9bc78baf306",
  "assets/cars/ktm-450-exc-robbie-maddison-ed-motocross.webp?v=0.6.2": "72b6b3071cf474d9e862b14ecb2c82563b5bfec853240901f4c81f827fd374b5",
  "assets/cars/zivko-edge-540-v3-plane-thumb.webp?v=0.6.2": "0f417cf203da0b0ce5be1f159c719ee9735c7406dee7a437ae35e073107c74b4",
  "assets/cars/zivko-edge-540-v3-plane.webp?v=0.6.2": "765d13eb85991250b6ba9f7fa72c8894004fb78075b7c641f90425b43137ba69",
  "assets/cars/peugeot-205-t16-rally-thumb.webp?v=0.6.2": "8777dd390e7c19c284ee57159fcbd7a2651f60724d57a031ecdb2e00b9b6557e",
  "assets/cars/peugeot-205-t16-rally.webp?v=0.6.2": "740492dfc88f3504e47a4cdce10019bdc43f5838355a595e1c6e80893b352714",
  "assets/cars/genty-automobile-akylone-hypercar-thumb.webp?v=0.6.2": "74f161e3d3c2ce61ad006a50dd22eeec69cc2c50fe16f2df2f316db50f643be0",
  "assets/cars/genty-automobile-akylone-hypercar.webp?v=0.6.2": "fb619c3c2959bdae6aca85d5b29251823f4321733fe5a41ee5b7614285f83c60",
  "assets/cars/koenigsegg-agera-r-hypercar-thumb.webp?v=0.6.2": "62e0943afdefc1194f9796d43cd3ab8935aeebce28c55dc126658396a60fdbd0",
  "assets/cars/koenigsegg-agera-r-hypercar.webp?v=0.6.2": "00ddadd363f46ce5443036d03cb0d3aee7995a1287756054f387ddf70fa5e7ee",
  "assets/cars/jeep-grand-cherokee-srt-8-monster-truck-thumb.webp?v=0.6.2": "7df08878fe69a80813c9b952611daf7a73d87c29fec7c609bfc353b7900c2d4f",
  "assets/cars/jeep-grand-cherokee-srt-8-monster-truck.webp?v=0.6.2": "67a149be0fe4d85ee3ea6292eb1cf25416cda193d10ecfe4f55606778c103ef9",
  "assets/cars/ferrari-roma-street-2-thumb.webp?v=0.6.2": "94ca46d6c408b4112689b9bfd16b12a7fc8cf8100a22887e2f3536207c6dc2a7",
  "assets/cars/ferrari-roma-street-2.webp?v=0.6.2": "c6faa780c6e9a708f0f5bef98610208c2ebb0381f032180c1955f20188bea743",
  "assets/cars/honda-nsx-liberty-walk-street-2-thumb.webp?v=0.6.2": "73270c93747215489b7bbae8e9b07552ccb86bcbe1876006dd500950de59010a",
  "assets/cars/honda-nsx-liberty-walk-street-2.webp?v=0.6.2": "77705b0c69751f1acf17fd477a88a9e7e8639f92ddebd6c00189139c04475d20",
  "assets/cars/triumph-rocket-3-r-street-2-thumb.webp?v=0.6.2": "46667a4ceeb22bd470be5fb104b97cee0433393737a6426822e7d731dde67e85",
  "assets/cars/triumph-rocket-3-r-street-2.webp?v=0.6.2": "8b29bf4fc559b38a48a8a2026dc6bcc464a82a4a7ffaed7a19e722ee29bed9f9",
  "manifest.webmanifest?v=0.6.2": "bf3eaf5054d1351e47eb78bd361ecc77861cf8c226c2f2fb63c85c2c8d71e685",
  "app.css?v=0.6.2": "e8746b430816bbbb6be2abe58850c6f532cdca4e0611d21c2d2681c437812713",
  "icons/meta-lab-180.png?v=0.6.2": "ddd8b15c774daa185f068c3c2eec9d12897df1371ceefff5c7f03ec59659f4eb",
  "data.js?v=0.6.2": "88058c5a2f9a548987c8d30d03ad7bcab794957f73948fce1dbcb9da3dbf0814",
  "personal.js?v=0.6.2": "19f278f1c7724de8b6fd124cbbac83612a6a2d628243df965630ef95c2319853",
  "analysis.js?v=0.6.2": "ba786c46d0267c8b25d1e05ec6f510134f32c8a0b009a11f4f4a5c94c5faf83a",
  "mine.js?v=0.6.2": "8c7e4603ad6ae474233a8731663c7942b5305176cbd4886d65c24cf675ec4475",
  "trend.js?v=0.6.2": "35911f1a03e81187bb4ebecd0d916d964726768c7bd234d7ce1b9ce59aa157d9",
  "car-photos.js?v=0.6.2": "7d3d72796b36d23f6a0bd00a010969f11d0ec135c6e801092f95cfa9a609ef67",
  "vehicle.js?v=0.6.2": "b54f8e215e4469ab114d8bc2dbd72474f566e399c7b7d6b59473200c6fb7e005",
  "compare.js?v=0.6.2": "6bd26137df3e0eb65ac694d9ab3ed6fa5d6e139457b2f242ca30654369c9c1ac",
  "app.js?v=0.6.2": "3e34cdd12483d7711fa05b520e804d8924ac3f759241a51e1f7551b522cc1077",
  "pwa.js?v=0.6.2": "71e86a909ae9b28883eea1cf4b93b95d28c38dc6c2acb41858f8aa8f38be39d2"
};
/* RELEASE ASSETS END */

const scope = new URL(self.registration.scope);
const cachePrefix = 'tcmf-meta-lab:' + scope.href + ':';
const releaseCache = cachePrefix + RELEASE + ':' + BUILD;
const assets = new Map(Object.entries(ASSETS).map(([path, hash]) => [new URL(path, scope).href, hash]));
const indexUrl = new URL('index.html', scope).href;
const activeMarker = new URL('._tcmf_active', scope).href;

async function matchesAsset(response, url) {
  if (!response?.ok) return false;
  const bytes = await response.clone().arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hash = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
  return hash === assets.get(url);
}

async function verifiedFetch(url) {
  const response = await fetch(url, {cache: 'no-store', credentials: 'omit', redirect: 'error'});
  if (!await matchesAsset(response, url)) throw new Error('Release file unavailable or checksum mismatch');
  return response;
}

async function installRelease() {
  // An unchanged file can be reused even when its release query has changed.
  // Recheck its digest before letting it into the new, still-inactive cache.
  const [previous] = await previousReleases().catch(() => []);
  const priorCache = previous ? await caches.open(previous).catch(() => null) : null;
  const byPath = new Map((await priorCache?.keys().catch(() => []) ?? [])
    .map(request => [new URL(request.url).pathname, request]));
  const urls = [...assets.keys()];
  const entries = [];
  for (let index = 0; index < urls.length; index += 12) {
    entries.push(...await Promise.all(urls.slice(index, index + 12).map(async url => {
      const request = byPath.get(new URL(url).pathname);
      const old = request && await priorCache.match(request).catch(() => null);
      const response = await matchesAsset(old, url).catch(() => false) ? old : await verifiedFetch(url);
      return [url, response];
    })));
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
