NAME=$1;

if [ -z $NAME ]; then
  echo "Usage: $0 <FILENAME>";
  exit 1;
fi

DIR=./src/routes/drawing
DIRNAME=$DIR/$NAME

if [ -d "$DIRNAME" ]; then
  echo "$DIRNAME already exists."
  exit 1
fi

cp ./static/drawings/webp/template.webp ./static/drawings/webp/$NAME.webp

mkdir -p $DIRNAME

date_now=$(date '+%Y-%m-%d %H:%M:%S.000 %:z')

cat $DIR/template/+page.svelte |  sed -E "s#(createdAt:[[:space:]]*)'[^']*'#\1'$date_now'#" > $DIRNAME/+page.svelte
