import path from 'node:path';
import { rollup } from 'rollup';
import { expect, it } from 'vitest';
import Plugin from '../src';

it('特殊情况', async () => {
  const bundle = await rollup({
    input: path.join(__dirname, './files/other.mjs'),
    plugins: [
      Plugin({
        libraryMap: {
          '@thinke/any-lib': {
            module: ({ module, library }) => `import { ${module} } from '${library}/es/${module}';`,
            style: ({ library, module }) => `import '${library}/es/${module}/style.css';`,
          },
        },
      }),
    ],
  });

  expect((await bundle.generate({ format: 'es' })).output[0].code).toMatchInlineSnapshot(`
    "import { Button61 } from '@thinke/any-lib/es/Button61';
    import '@thinke/any-lib/es/Button61/style.css';
    import { Dialog16 } from '@thinke/any-lib/es/Dialog16';
    import '@thinke/any-lib/es/Dialog16/style.css';
    import { Icon16 } from '@thinke/any-lib/es/Icon16';
    import '@thinke/any-lib/es/Icon16/style.css';
    import { Button1 } from '@thinke/any-lib/es/Button1';
    import '@thinke/any-lib/es/Button1/style.css';
    import { IconK } from '@thinke/any-lib/es/IconK';
    import '@thinke/any-lib/es/IconK/style.css';
    import { ButtonCC } from '@thinke/any-lib/es/ButtonCC';
    import '@thinke/any-lib/es/ButtonCC/style.css';
    import { IconN } from '@thinke/any-lib/es/IconN';
    import '@thinke/any-lib/es/IconN/style.css';
    import { ButtonC } from '@thinke/any-lib/es/ButtonC';
    import '@thinke/any-lib/es/ButtonC/style.css';
    import { Iconv } from '@thinke/any-lib/es/Iconv';
    import '@thinke/any-lib/es/Iconv/style.css';

    // import { xX } from '@thinke/any-lib/es/xX'; import '@thinke/any-lib/es/xX/style.css'; import { Dialog16 } from '@thinke/any-lib/es/Dialog16'; import '@thinke/any-lib/es/Dialog16/style.css'; import { Icon16 } from '@thinke/any-lib/es/Icon16'; import '@thinke/any-lib/es/Icon16/style.css';


    console.log(IconK,Button61, Dialog16, Icon16, Button1,ButtonCC,IconN,ButtonC,Iconv);
    "
  `);
  await bundle.close();
});

it('run in options', async () => {
  const bundle = await rollup({
    input: path.join(__dirname, './files/base.mjs'),
    plugins: [
      Plugin({
        libraryMap: {
          anyLib: {
            module: ({ module, library }) => `import { ${module} } from '${library}/es/${module}';`,
          },
          '@thinke/anyLib': {
            module: ({ module, library }) => `import { ${module} } from '${library}/es/${module}';`,
            style: ({ library, module }) => `import '${library}/es/${module}/style.css';`,
          },
        },
      }),
    ],
  });

  expect((await bundle.generate({ format: 'es' })).output[0].code).toMatchInlineSnapshot(`
    "import { Button61, Dialog16, Icon16 } from '@thinke/any-lib';
    import { Button6 } from '@thinke/anyLib/es/Button6';
    import '@thinke/anyLib/es/Button6/style.css';
    import { Dialog6 } from '@thinke/anyLib/es/Dialog6';
    import '@thinke/anyLib/es/Dialog6/style.css';
    import { Icon6 } from '@thinke/anyLib/es/Icon6';
    import '@thinke/anyLib/es/Icon6/style.css';
    import { Button } from 'anyLib/es/Button';
    import { Dialog } from 'anyLib/es/Dialog';
    import { Icon } from 'anyLib/es/Icon';
    import { Button2 } from 'anyLib2';
    import Button3 from 'anyLib3';
    import * as Button8 from 'anyLib8';

    console.log(Button, Dialog, Icon, Button2, Button3, Button6, Dialog6, Icon6, Button8.id, Button61, Dialog16, Icon16);
    "
  `);
  await bundle.close();
});

it('not run in not options', async () => {
  const bundle = await rollup({
    input: path.join(__dirname, './files/base.mjs'),
    plugins: [Plugin()],
  });

  expect((await bundle.generate({ format: 'es' })).output[0].code).toMatchInlineSnapshot(`
    "import { Button61, Dialog16, Icon16 } from '@thinke/any-lib';
    import { Button6, Dialog6, Icon6 } from '@thinke/anyLib';
    import { Button, Dialog, Icon } from 'anyLib';
    import { Button2 } from 'anyLib2';
    import Button3 from 'anyLib3';
    import * as Button8 from 'anyLib8';

    console.log(Button, Dialog, Icon, Button2, Button3, Button6, Dialog6, Icon6, Button8.id, Button61, Dialog16, Icon16);
    "
  `);
  await bundle.close();
});
