for dir in ./src/routes/drawing/*/; do
  echo -n "$(basename "$dir"): "
  jj log --color=never -r "roots(::@ & files('$dir'))" -T 'author.timestamp().local()' --no-graph
  echo
done
