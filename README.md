<p align="center">
  <img src="assets/banner.svg" alt="turkish-plate: validate, clean up and format Turkish licence plates" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/cagatyllc/turkish-plate/actions/workflows/ci.yml"><img src="https://github.com/cagatyllc/turkish-plate/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/TypeScript-ready-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/tests-36%20passing-7ee787" alt="36 tests passing" />
  <img src="https://img.shields.io/badge/dependencies-0-86A8E7" alt="Zero dependencies" />
  <img src="https://img.shields.io/badge/license-MIT-91EAE4" alt="License: MIT" />
</p>

<p align="center">
  <a href="#usage">Usage</a> •
  <a href="#api">API</a> •
  <a href="#rules-it-checks">Rules</a> •
  <a href="#türkçe">Türkçe</a>
</p>

Validate, clean up and format Turkish vehicle licence plates, and find out which province a plate belongs to. Small, typed, no runtime dependencies.

> 🇹🇷 Türkçe açıklama aşağıda: [Türkçe](#türkçe)

I wrote this while working on [OtoEmsal](https://otoemsal.com), where people type plates in every possible way: `34abc123`, `34-ABC-123`, `34 İK 123` from a Turkish keyboard, or with the `TR` band pasted in front. This package turns all of those into one clean value and tells you clearly when a plate can't exist.

<p align="center">
  <img src="assets/normalize.svg" alt="Messy inputs like 34abc123, 34-ABC-123 and TR 34 abc 123 all become the plate 34 ABC 123 in İstanbul" width="85%" />
</p>

## Install

```bash
npm install github:cagatyllc/turkish-plate
```

## Usage

<p align="center">
  <img src="assets/demo.svg" alt="Terminal demo of formatPlate, getPlateProvince and validatePlate" width="80%" />
</p>

```ts
import { formatPlate, parsePlate, validatePlate } from "turkish-plate";

formatPlate("34abc123");      // "34 ABC 123"
formatPlate("tr-06-ab-1234"); // "06 AB 1234"
formatPlate("34 ABCD 12");    // null

parsePlate("35 AB 123");
// {
//   provinceCode: "35",
//   province: "İzmir",
//   letters: "AB",
//   digits: "123",
//   formatted: "35 AB 123",
//   compact: "35AB123"
// }

validatePlate("34 ÇA 123");   // { valid: false, error: "INVALID_LETTER" }
validatePlate("82 A 1234");   // { valid: false, error: "UNKNOWN_PROVINCE" }
```

`validatePlate` returns a reason when it fails, so you can show a useful message in a form instead of a generic "invalid plate".

## API

| Function | Returns |
| --- | --- |
| `validatePlate(input)` | `{ valid: true, plate }` or `{ valid: false, error }` |
| `parsePlate(input)` | `Plate` or `null` |
| `isValidPlate(input)` | `boolean` |
| `formatPlate(input)` | `"34 ABC 123"` or `null` |
| `normalizePlate(input)` | Cleaned string without spaces, e.g. `"34ABC123"` (does not validate) |
| `getPlateProvince(input)` | Province name from a plate, or `null` |
| `getProvinceName(code)` | Province name from a code like `"34"` or `6`, or `null` |
| `PROVINCES` | Map of all 81 codes to names |
| `PLATE_LETTERS` | The 23 letters plates can use |

Error codes:

| Code | Meaning |
| --- | --- |
| `EMPTY` | Nothing was entered |
| `BAD_FORMAT` | Not shaped like a plate (2 digits, 1-3 letters, 2-5 digits) |
| `UNKNOWN_PROVINCE` | Province code is not between 01 and 81 |
| `INVALID_LETTER` | Uses Ç, Ğ, İ, Ö, Ş, Ü, Q, W or X |
| `BAD_LENGTH` | Letter and digit counts don't form a real layout |

## Rules it checks

A standard plate is a province code (01-81), a group of letters and a group of digits. The number of digits depends on the number of letters:

<p align="center">
  <img src="assets/layouts.svg" alt="The six standard Turkish plate layouts" width="90%" />
</p>

| Layout | Example |
| --- | --- |
| `99 X 9999` | `06 A 1234` |
| `99 X 99999` | `34 T 12345` |
| `99 XX 999` | `35 AB 123` |
| `99 XX 9999` | `16 AB 1234` |
| `99 XXX 99` | `01 ABC 12` |
| `99 XXX 999` | `34 ABC 123` |

Letters come from the Latin alphabet without Q, W and X. The Turkish-only letters Ç, Ğ, İ, Ö, Ş and Ü are never used.

The package checks the shape of a plate. It does not know which series have actually been issued, and it does not cover special plates like the governor's two-part plate or military plates.

## Development

```bash
npm install
npm test
npm run build
node scripts/build-assets.mjs   # redraw the README images
```

## License

MIT © [Çağatay Lüleci](https://github.com/cagatyllc)

---

## Türkçe

<p align="center">
  <img src="assets/plate.svg" alt="34 ABC 123 plakası" width="380" />
</p>

Türk araç plakalarını doğrular, temizler, standart biçime getirir ve plakanın hangi ile ait olduğunu söyler. Küçük, TypeScript tipli ve çalışma zamanında hiçbir bağımlılığı yok.

Bunu [OtoEmsal](https://otoemsal.com) üzerinde çalışırken yazdım. Kullanıcılar plakayı her şekilde yazıyor: `34abc123`, `34-ABC-123`, Türkçe klavyeden `34 İK 123` ya da başında `TR` ile. Bu paket hepsini tek bir temiz değere çevirir ve olamayacak bir plakada nedenini açıkça söyler.

<p align="center">
  <img src="assets/normalize.svg" alt="34abc123, 34-ABC-123 ve TR 34 abc 123 gibi yazımların hepsi 34 ABC 123 plakasına dönüşür" width="85%" />
</p>

### Kurulum

```bash
npm install github:cagatyllc/turkish-plate
```

### Kullanım

```ts
import { formatPlate, parsePlate, validatePlate } from "turkish-plate";

formatPlate("34abc123");      // "34 ABC 123"
formatPlate("tr-06-ab-1234"); // "06 AB 1234"
formatPlate("34 ABCD 12");    // null

parsePlate("35 AB 123")?.province; // "İzmir"

validatePlate("34 ÇA 123");   // { valid: false, error: "INVALID_LETTER" }
validatePlate("82 A 1234");   // { valid: false, error: "UNKNOWN_PROVINCE" }
```

`validatePlate` hata durumunda bir neden döndürür. Böylece formda "geçersiz plaka" yerine işe yarar bir mesaj gösterebilirsin.

### Hata kodları

| Kod | Anlamı |
| --- | --- |
| `EMPTY` | Hiçbir şey girilmemiş |
| `BAD_FORMAT` | Plaka biçiminde değil (2 rakam, 1-3 harf, 2-5 rakam) |
| `UNKNOWN_PROVINCE` | İl kodu 01 ile 81 arasında değil |
| `INVALID_LETTER` | Ç, Ğ, İ, Ö, Ş, Ü, Q, W veya X içeriyor |
| `BAD_LENGTH` | Harf ve rakam sayıları geçerli bir düzen oluşturmuyor |

### Kontrol edilen kurallar

Standart plaka bir il kodu (01-81), bir harf grubu ve bir rakam grubundan oluşur. Rakam sayısı harf sayısına göre değişir:

<p align="center">
  <img src="assets/layouts.svg" alt="Altı standart plaka düzeni" width="90%" />
</p>

| Düzen | Örnek |
| --- | --- |
| `99 X 9999` | `06 A 1234` |
| `99 X 99999` | `34 T 12345` |
| `99 XX 999` | `35 AB 123` |
| `99 XX 9999` | `16 AB 1234` |
| `99 XXX 99` | `01 ABC 12` |
| `99 XXX 999` | `34 ABC 123` |

Harfler Q, W ve X dışındaki Latin harfleridir. Ç, Ğ, İ, Ö, Ş ve Ü plakalarda kullanılmaz.

Paket plakanın biçimini kontrol eder. Hangi serilerin gerçekten verildiğini bilmez; vali plakası veya askeri plakalar gibi özel plakaları kapsamaz.

### Lisans

MIT © [Çağatay Lüleci](https://github.com/cagatyllc)
