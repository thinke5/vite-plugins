async function m() {
  const data = await import(
    'importxxxx:text/js;base64,Y29uc3QgZGF0YSA9IHsKICBhOiAxLAogIGI6IDIsCiAgYzogIuebtOaOpeegtOmXqPCfjI0iLAogIG5hbWU6ICd0ZXN0SnMnCn0KZXhwb3J0IGRlZmF1bHQgZGF0YTs='
  );

  return data;
}
m();
