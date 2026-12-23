// Short help (-h) lists commands and the everyday options. The full option reference is
// available as `aigf help -a`; current values are shown by `aigf hints`.

const SHORT = {
  ru: `AI Git Flow {version}: помощник для Git на основе нейросетей

Использование: aigf <команда> [параметры]
               aigf [параметры]              команда по умолчанию: commit

Команды
   commit      ветка, коммиты, push и pull request (по умолчанию)
   init        настройка: нейросеть, ключ, модели
   readme      создать README.md по проекту
   license     создать файл LICENSE
   issue       создать issue из заметки: aigf issue "текст"
   doctor      проверить окружение и качество модели
   provider    нейросети: list, use, add, key, remove, models
   config      настройки по умолчанию: show, set, unset, path
   hints       текущие значения параметров и как их менять

Частые параметры
   -b, --branch <имя>    новая ветка; "." оставляет текущую
   --stay, --here        без новой ветки и без pull request
   --dry-run             показать план, ничего не менять
   -y, --yes             не задавать вопросов
   --draft               pull request как черновик
   --deep-pr             подробный pull request
   --lang ru|en          язык текстов

Все параметры: aigf help -a
`,
  en: `AI Git Flow {version}: a Git assistant powered by language models

Usage: aigf <command> [options]
       aigf [options]                 default command: commit

Commands
   commit      branch, commits, push and pull request (default)
   init        setup: provider, key, models
   readme      create README.md for the project
   license     create a LICENSE file
   issue       create an issue from a note: aigf issue "text"
   doctor      check the environment and the model quality
   provider    providers: list, use, add, key, remove, models
   config      default settings: show, set, unset, path
   hints       current option values and how to change them

Common options
   -b, --branch <name>   new branch; "." keeps the current one
   --stay, --here        no new branch and no pull request
   --dry-run             show the plan, change nothing
   -y, --yes             do not ask questions
   --draft               open the pull request as a draft
   --deep-pr             detailed pull request
   --lang en|ru          language of generated texts

All options: aigf help -a
`,
};

const ALL = {
  ru: `AI Git Flow {version}: все параметры

Ветка и коммиты
  -b, --branch <имя>      новая ветка; "." оставляет текущую
  -s, --stay, --here      не создавать ветку (и не создавать pull request)
  --dry-run, --dry        показать результат, ничего не менять
  -y, --yes               не спрашивать подтверждение
  --no-push               не отправлять ветку на GitHub

Pull request
  --base <ветка>          в какую ветку открыть PR (по умолчанию: от которой создана новая)
  --draft                 открыть PR как черновик
  --no-pr                 не создавать PR
  --deep-pr               подробный PR: в запрос уходит diff, добавляются проверки и заметки
  --pr-max-chars <число>  сколько символов diff отправлять в подробном режиме (15000)

Язык и нейросеть
  --lang en|ru            язык текстов: коммиты, PR, README, issue
  --ui-lang en|ru         язык интерфейса и подсказок
  --provider <имя>        нейросеть на один запуск
  --model <имя>           модель для коротких текстов (темы коммитов)
  --pr-model <имя>        модель для PR, README и issue

Для license, issue и readme
  --type <вид>            license: mit, apache-2.0, gpl-3.0 и другие
  --author <имя>          license: правообладатель
  --year <год>            license: год
  --labels a,b            issue: метки
  --force                 перезаписать LICENSE или README.md без вопроса

Прочее
  --insecure              не проверять TLS-сертификаты (небезопасно)
  -h, --help              короткая справка; с -a или "help -a" полная
  -a, --all               полная справка (вместе с -h или командой help)
  -v, --version           версия
  hints                   текущие значения параметров (то же: --hints)
`,
  en: `AI Git Flow {version}: all options

Branch and commits
  -b, --branch <name>     new branch; "." keeps the current one
  -s, --stay, --here      do not create a branch (and no pull request)
  --dry-run, --dry        show the result, change nothing
  -y, --yes               do not ask for confirmation
  --no-push               do not push the branch to GitHub

Pull request
  --base <branch>         branch the PR targets (default: the one the new branch came from)
  --draft                 open the PR as a draft
  --no-pr                 do not create a PR
  --deep-pr               detailed PR: the diff is sent, checks and notes are added
  --pr-max-chars <n>      diff characters sent in detailed mode (15000)

Language and model
  --lang en|ru            language of texts: commits, PR, README, issue
  --ui-lang en|ru         language of the interface and tips
  --provider <name>       provider for this run only
  --model <name>          model for short texts (commit subjects)
  --pr-model <name>       model for PR, README and issue

For license, issue and readme
  --type <kind>           license: mit, apache-2.0, gpl-3.0 and others
  --author <name>         license: copyright holder
  --year <year>           license: year
  --labels a,b            issue: labels
  --force                 overwrite LICENSE or README.md without asking

Other
  --insecure              skip TLS verification (unsafe)
  -h, --help              short help; with -a or "help -a" the full one
  -a, --all               full help (together with -h or the help command)
  -v, --version           version
  hints                   current option values (same as --hints)
`,
};

export const helpFor = (locale, version, { all = false } = {}) => {
  const table = all ? ALL : SHORT;
  return table[locale === 'ru' ? 'ru' : 'en'].replace('{version}', version);
};
