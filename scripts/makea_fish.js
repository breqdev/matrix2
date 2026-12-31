// Source: view-source:https://weepingwitch.github.io/maf.html
import { createCanvas } from "@napi-rs/canvas";

function mt_rand(min = 0, max = Number.MAX_SAFE_INTEGER) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randf(min, max) {
  return Math.random() * (max - min + 1) + min;
}
function random_int(min, max) {
  return mt_rand(min, max);
}

function mt_getrandmax() {
  return Number.MAX_SAFE_INTEGER;
}

function d2r(deg) {
  return deg * (Math.PI / 180);
}

function randfrom(myarray) {
  return myarray[Math.floor(Math.random() * myarray.length)];
}
function clone(thing) {
  return JSON.parse(JSON.stringify(thing));
}
var IMG_ARC_PIE = 69;

var font = null;

function imagecolorallocate(nimg, r, g, b, a = 255) {
  var color = {};
  color.r = r;
  color.g = g;
  color.b = b;
  color.a = a;
  color.style =
    "#" +
    r.toString(16).padStart(2, "0") +
    g.toString(16).padStart(2, "0") +
    b.toString(16).padStart(2, "0") +
    a.toString(16).padStart(2, "0");
  return color;
}

function imagecolorallocatealpha(nimg, r, g, b, a) {
  return imagecolorallocate(nimg, r, g, b, a);
}

function imagefilledellipse(image, cx, cy, iw, ih, cs) {
  image.fillStyle = cs.style;
  image.beginPath();
  image.ellipse(cx, cy, iw / 2, ih / 2, 0, 0, Math.PI * 2);
  image.fill();
}

function imageellipse(image, cx, cy, iw, ih, cs) {
  image.strokeStyle = cs.style;
  image.beginPath();
  image.ellipse(cx, cy, iw / 2, ih / 2, 0, 0, Math.PI * 2);
  image.stroke();
}

function imagearc(image, cx, cy, w, h, sa, ea, ci) {
  var cs = imagecolorallocatealpha(image, ci.r, ci.g, ci.b, 125);
  image.strokeStyle = cs.style;
  image.beginPath();
  image.ellipse(cx, cy, w / 2, h / 2, 0, d2r(sa), d2r(ea));
  image.stroke();
}

function imagefilledarc(image, cx, cy, w, h, sa, ea, c, idk) {
  image.fillStyle = c.style;
  image.beginPath();
  image.moveTo(cx, cy);
  image.ellipse(cx, cy, w / 2, h / 2, 0, d2r(sa), d2r(ea));
  image.lineTo(cx, cy);

  image.fill();
}

function array(a, b, c) {
  var ar = [a, b, c];
  return ar;
}

function imagegradientellipse(image, cx, cy, iw, ih, ic, oc) {
  var w = Math.abs(iw);
  var h = Math.abs(ih);

  var bb = imagecolorallocate(image, 0, 0, 0);
  imagefilledellipse(image, cx, cy, w + 4, h + 4, bb);

  var c0 = (oc.r - ic.r) / w;
  var c1 = (oc.g - ic.g) / w;
  var c2 = (oc.b - ic.b) / w;

  var i = 0;
  var j = 0;
  var is = w < h ? w / h : 1;
  var js = h < w ? h / w : 1;
  var usestr = mt_rand(0, 10);
  var offsamt = mt_rand(-5, 5);
  while (1) {
    offsamt = offsamt + mt_rand(-3, 3);
    if (usestr > 6) offsamt = 0;
    var r = oc.r - Math.floor(i * c0) + offsamt;
    var g = oc.g - Math.floor(i * c1) + offsamt;
    var b = oc.b - Math.floor(i * c2) + offsamt;
    var c = imagecolorallocate(image, clamp(r), clamp(g), clamp(b));
    imagefilledellipse(image, cx, cy, w - i, h - j, c);
    if (i < w) {
      i += is;
    }
    if (j < h) {
      j += js;
    }
    if (i >= w && j >= h) {
      break;
    }
  }
}

function imagegradientellipsealpha(image, cx, cy, w, h, ic, oc) {
  w = abs(w);
  h = abs(h);

  c0 = (oc.r - ic.r) / w;
  c1 = (oc.g - ic.g) / w;
  c2 = (oc.b - ic.b) / w;
  ot = oc.a;
  it = ic.a;
  ct = (ot - it) / w;
  i = 0;
  j = 0;
  is = w < h ? w / h : 1;
  js = h < w ? h / w : 1;
  while (1) {
    r = oc.r - floor(i * c0);
    g = oc.g - floor(i * c1);
    b = oc.b - floor(i * c2);
    t = ot - floor(i * ct);
    c = imagecolorallocatealpha(image, r, g, b, t);
    imageellipse(image, cx, cy, w - i, h - j, c);
    if (i < w) {
      i += is;
    }
    if (j < h) {
      j += js;
    }
    if (i >= w && j >= h) {
      break;
    }
  }
}

function flipovermid(col) {
  var rx = col.r - 127;
  var gx = col.g - 127;
  var bx = col.b - 127;
  rx = -rx;
  bx = -bx;
  gx = -gx;
  col.r = rx + 127;
  col.g = gx + 127;
  col.b = bx + 127;
  col.style =
    "#" +
    col.r.toString(16).padStart(2, "0") +
    col.g.toString(16).padStart(2, "0") +
    col.b.toString(16).padStart(2, "0") +
    col.a.toString(16).padStart(2, "0");
  return col;
}

function purebell(min, max, std_deviation = 40, step = 1) {
  var random_number = mt_rand(min, max);
  random_number = random_number / 10;
  random_number = Math.round(random_number);
  random_number = random_number * 10;
  return random_number;
}

function clamp(current) {
  current = Math.max(0, Math.min(255, current));
  return current;
}

function waitgen(image) {
  Width = 400;
  Height = 256;

  image.save();
  image.translate(Width / 2, Height / 2);
  rotdegree = mt_rand(-45, 45);
  image.rotate(d2r(rotdegree));
  image.translate(-Width / 2, -Height / 2);

  xpos = mt_rand(20, 140);
  ypos = Height / 2;
  image.font = "20px Arial";
  image.fillStyle = "#ffffff";
  image.fillText("come back at 11:11", xpos, ypos);
}

function maingen(image) {
  var Width = 400;
  var Height = 256;

  image.save();
  image.translate(Width / 2, Height / 2);
  var rotdegree = mt_rand(-45, 45);
  rotdegree = rotdegree / 2;
  image.rotate(d2r(rotdegree));
  image.translate(-Width / 2, -Height / 2);

  var bgb = imagecolorallocate(image, 0, 0, 255);
  var bbb = imagecolorallocate(image, 0, 0, 0);
  var white = imagecolorallocate(image, 255, 255, 255);

  // ##generate inner color
  var Red = mt_rand(12, 233);
  var Green = mt_rand(12, 233);
  var Blue = mt_rand(12, 233);
  var Colour1 = imagecolorallocate(image, Red, Green, Blue);

  // ##generate outer color
  var tr = clamp(mt_rand(-20, 20) + Red);
  var tg = clamp(mt_rand(-20, 20) + Green);
  var tb = clamp(mt_rand(-20, 20) + Blue);
  var Colour2 = imagecolorallocate(image, tr, tg, tb);

  var c3 = flipovermid(clone(Colour1));
  Red = c3.r;
  Green = c3.g;
  Blue = c3.b;

  var Colour3 = imagecolorallocate(image, Red, Green, Blue);
  var Ca1 = imagecolorallocatealpha(image, Red, Green, Blue, 100);
  tr = clamp(mt_rand(-50, 50) + Red);
  tb = clamp(mt_rand(-50, 50) + Blue);
  tg = clamp(mt_rand(-50, 50) + Green);
  var Colour4 = imagecolorallocate(image, tr, tg, tb);
  var Ca3 = imagecolorallocatealpha(image, tr, tg, tb, 100);
  var temp = Red;
  Red = Green;
  Green = Blue;
  Blue = temp;
  var Colour5 = imagecolorallocate(image, Red, Green, Blue);
  var Ca2 = imagecolorallocatealpha(image, Red, Green, Blue, 100);
  tr = clamp(mt_rand(-50, 50) + Red);
  tg = clamp(mt_rand(-50, 50) + Green);
  tb = clamp(mt_rand(-50, 50) + Blue);
  var Colour6 = imagecolorallocate(image, tr, tg, tb);
  var Ca4 = imagecolorallocatealpha(image, tr, tg, tb, 100);
  var Len = mt_rand(Width / 4, Width - Width / 3);
  var Het = mt_rand(Height / 5, Height / 2);

  //##tail
  if (mt_rand(0, 10) > 4) {
    imagegradientellipse(
      image,
      Width / 2 + Len / 2,
      Height / 2,
      Het / 2,
      Het * 1.4,
      Colour3,
      Colour4,
    );
  } else {
    imagefilledarc(
      image,
      Width / 2 + (Len * 1) / 3,
      Height / 2,
      (Len * 2) / 3 + 3,
      Het * 2 + 3,
      329,
      31,
      bbb,
      IMG_ARC_PIE,
    );
    imagefilledarc(
      image,
      Width / 2 + (Len * 1) / 3,
      Height / 2,
      (Len * 2) / 3,
      Het * 2,
      330,
      30,
      Colour3,
      IMG_ARC_PIE,
    );
    imagefilledellipse(image, Width / 2 + (Len * 3) / 5, Height / 2, Len / 7, Het * (5 / 6), Ca4);
    imagefilledellipse(image, Width / 2 + (Len * 3) / 5, Height / 2, Len / 8, Het * (4 / 6), Ca2);
  }
  //##frontbottomfin
  imagegradientellipse(
    image,
    Width / 2 - Len / 4,
    Height / 2 + Het / 3,
    Len / 6,
    Het / 3,
    Colour5,
    Colour6,
  );
  //#backbottomfin
  imagegradientellipse(
    image,
    Width / 2 + Len / 5,
    Height / 2 + Het / 3,
    Len / 3,
    Het * (2 / 5),
    Colour4,
    Colour3,
  );
  //#topfin

  if (mt_rand(0, 10) > 4) {
    imagegradientellipse(
      image,
      Width / 2,
      Height / 2 - Het * (2 / 5),
      Len / 2,
      Het / 2,
      Colour6,
      Colour5,
    );
  } else {
    imagefilledarc(
      image,
      Width / 2,
      Height / 2 - Het * (1 / 7),
      Len + 1,
      Het + 1,
      264,
      321,
      bbb,
      IMG_ARC_PIE,
    );
    imagefilledarc(
      image,
      Width / 2,
      Height / 2 - Het * (1 / 7),
      Len,
      Het,
      265,
      320,
      Colour6,
      IMG_ARC_PIE,
    );
  }

  //#fishbody
  imagegradientellipse(image, Width / 2, Height / 2, Len, Het, Colour1, Colour2);

  var stcolors = [Ca1, Ca2, Ca3, Ca4, Colour1, Colour2];
  var sc1 = stcolors[random_int(0, 3)];

  var sc2 = stcolors[random_int(0, 3)];
  var sc3 = stcolors[random_int(4, 5)];

  //#stripes

  var strtype = mt_rand(0, 12);
  if (strtype < 4) {
    imagefilledellipse(image, Width / 2 - Len / 7, Height / 2, Len / 5, Het * (5 / 6), sc2);

    imagefilledellipse(image, Width / 2 + Len / 7, Height / 2, Len / 5, Het * (5 / 6), sc2);
    imagefilledellipse(image, Width / 2, Height / 2, Len / 5, Het, sc1);
  }
  if (strtype > 3 && strtype < 7) {
    imagefilledellipse(image, Width / 2 - Len / 7, Height / 2, Len / 5, Het, sc1);

    imagefilledellipse(image, Width / 2 + Len / 7, Height / 2, Len / 5, Het, sc1);
    // ##imagefilledellipse(image,(Width/2),(Height/2),Len/5,Het,Ca1);
  }
  if (strtype < 11 && strtype > 6) {
    imagefilledellipse(image, (Width * 3) / 6, Height / 2 - Het / 6, (Len * 8) / 9, Het / 4, sc1);
    imagefilledellipse(image, (Width * 3) / 6, Height / 2 + Het / 6, (Len * 8) / 9, Het / 4, sc1);
  }

  //#arc scales
  var numscales = random_int(35, 45);
  var nummade = 0;
  while (nummade < numscales) {
    nummade += 1;
    var posx = Math.floor(purebell(Width / 2 - Len / 3, Width / 2 + Len / 4), -1);
    var posy = Math.floor(purebell(Height / 2 - Het / 3, Height / 2 + Het / 3), -1);
    imagearc(image, posx, posy, Len / 7, Het / 5, 300, 60, Colour1);
    posx = Math.floor(purebell(Width / 2 - Len / 3, Width / 2 + Len / 4), -1);
    posy = Math.floor(purebell(Height / 2 - Het / 3, Height / 2 + Het / 3), -1);
    imagearc(image, posx, posy, Len / 7, Het / 5, 300, 60, Colour2);
  }

  //#gills
  var a = [") ) )", ") )", "))))", "", "))", ")))"];
  var rk = randfrom(a);
  var gillstring = randfrom(a);
  var th = Height / 2 + 10;
  imagettftext(image, Het * (1 / 3), 0, Width / 2 - Len / 4, th, sc2, font, gillstring);
  //#sidefin
  if (mt_rand(0, 10) > 4) {
    imagegradientellipse(
      image,
      (Width * 3) / 5,
      Height / 2,
      (Len * 3) / 5,
      Het / 3,
      Colour5,
      Colour6,
    );
  } else {
    imagefilledarc(
      image,
      Width / 2 - 2,
      Height / 2,
      (Len * 2) / 3 + 5,
      Het * 1.3 + 2,
      339,
      21,
      bbb,
      IMG_ARC_PIE,
    );
    imagefilledarc(
      image,
      Width / 2,
      Height / 2,
      (Len * 2) / 3,
      Het * 1.3,
      340,
      20,
      Colour5,
      IMG_ARC_PIE,
    );
  }
  //##eye
  imagefilledellipse(image, Width / 2 - Len / 3, Height / 2 - Het / 5, 12, 12, white);
  var ofsx = mt_rand(-2, 2);
  var ofsy = mt_rand(-2, 2);
  imagefilledellipse(image, Width / 2 - Len / 3 - ofsx, Height / 2 - Het / 5 - ofsy, 9, 9, bbb);
}

function imagettftext(image, size, angle, x, y, col, fon, text) {
  image.font = size.toString() + "px Arial";
  image.fillStyle = col.style;
  image.fillText(text, x, y);
}

const canvas = createCanvas(400, 256);
const ctx = canvas.getContext("2d");
maingen(ctx);
const pngData = await canvas.encode("png");
process.stdout.write(pngData);
