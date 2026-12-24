#!/bin/zsh
# Cuts single phone screens out of the old site's pictures and compresses them.
# The source folder is only read. Private details on a few screens are painted over.
SRC=${1:?Usage: zsh scripts/images.sh <img folder of the old site>}
P=$SRC/projects
OUT=$(cd "$(dirname "$0")/.." && pwd)/public/img
T=$(mktemp -d)
mkdir -p $OUT/icons $OUT/screens $OUT/me
# name source x1 x2 y1 y2 [extra magick args on the full picture]
cut() { local n=$1 s=$2 x1=$3 x2=$4 y1=$5 y2=$6; shift 6
  magick $P/$s.png "$@" -crop $((x2-x1))x$((y2-y1))+$x1+$y1 +repage -resize '1100x>' $T/$n.png && cwebp -quiet -q 80 $T/$n.png -o $OUT/screens/$n.webp }
icon() { magick $P/$2.png -background white -flatten -resize 240x240 $T/i-$1.png && cwebp -quiet -q 84 $T/i-$1.png -o $OUT/icons/$1.webp }

cut nearluk-1 nearluk1 49 335 104 704 &
cut nearluk-2 nearluk1 368 654 104 704 &
cut nearluk-3 nearluk1 688 973 104 704 &
cut nearluk-4 nearluk1 1001 1286 104 704 &
cut nearluk-5 nearluk1 1318 1604 104 704 &
cut quezone-1 quezone1 146 504 0 800 &
cut quezone-2 quezone1 528 908 0 800 -region 250x34+600+390 -blur 0x9 -region 170x40+780+390 -blur 0x9 -region 200x34+600+500 -blur 0x9 -region 200x34+600+622 -blur 0x9 +region &
cut jems-app-1 jems_app1 241 599 0 800 &
cut jems-app-2 jems_app1 1264 1622 0 800 &
cut jems-face jems_web4 112 908 38 752 &
cut jems-web-1 jems_web4 80 1800 0 790 &
cut jems-web-2 jems_web1 12 1780 190 800 &
cut jems-web-3 jems_web3 60 1760 0 800 &
cut jems-web-4 jems_web2 60 1760 0 700 &
cut payrup-1 payrup1 206 647 0 800 &
cut payrup-2 payrup1 722 1166 0 800 &
cut payrup-3 payrup1 1239 1683 0 800 &
wait
cut payrup-4 payrup2 718 1162 0 800 &
cut payrup-5 payrup3 924 1367 0 800 &
cut shas-1 shas1 134 600 0 800 &
cut shas-2 shas1 679 1149 0 800 &
cut shas-3 shas1 1269 1739 0 800 &
cut shas-4 shas2 722 1164 0 800 &
cut shas-5 shas2 1298 1739 0 800 &
cut radio-1 radio2 330 714 0 800 &
cut radio-2 radio1 1149 1532 0 800 &
cut radio-3 radio2 974 1357 0 800 &
cut jobprober-1 jobseek1 1056 1436 0 800 &
cut jobprober-2 jobseek1 364 743 0 800 &
cut jobprober-3 jobseek2 265 645 0 800 &
cut pravega-1 pravega1 175 633 0 800 &
cut pravega-2 pravega2 208 626 0 800 &
cut pravega-3 pravega2 720 1072 0 800 &
wait
cut cristal-app-1 newcrist3 457 692 350 774 &
cut cristal-app-2 newcrist3 710 945 350 774 &
cut cristal-app-3 newcrist3 963 1198 350 774 &
cut cristal-web-1 newcrist1 462 1416 78 736 -fill '#e8f0fe' -draw 'rectangle 514,254 884,292 rectangle 514,350 884,386' &
cut cristal-web-2 newcrist2 440 1735 150 700 &
cut team-app-1 teammotive3 738 951 354 782 &
cut team-app-2 teammotive3 968 1181 354 782 &
cut team-app-3 teammotive4 722 933 346 772 &
cut team-app-4 teammotive4 950 1163 346 772 &
cut team-web-1 teammotive1 228 1614 0 655 -fill '#e8f0fe' -draw 'rectangle 866,394 1106,418 rectangle 866,446 1106,470' &
cut victors-app-1 victor3 486 715 334 743 &
cut victors-app-2 victor3 730 959 334 743 &
cut victors-app-3 victor3 976 1205 334 743 &
cut victors-app-4 victor4 1037 1262 336 740 &
cut victors-web-1 victor1 476 1392 84 712 &
cut victors-web-2 victor2 440 1720 150 700 &
cut trueline-1 trueline1 478 1394 87 714 -fill '#36475f' -draw 'rectangle 518,218 700,250 rectangle 518,340 700,368' &
wait
icon nearluk nearluk & icon jems-app jems_app & icon jems-web jems_website & icon shasonline shas &
icon quezone quezone & icon payrup payrup & icon team-app teammotive-app & icon team-web teammotive &
icon cristal-app newcrist-app & icon cristal-web newcrist & icon victors-app victor-app & icon victors-web victor &
icon jobprober jobseek & icon radio-rain radio & icon trueline trueline & icon pravega pravega &
wait
rm -r $T
