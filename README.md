# Unsolo presentation site

This is a standalone static website. It does not contain or run the Unsolo application. English opens by default (`index.html`); Russian is available at `ru.html`. The presentation captures show the real Unsolo beta UI running with an invented project and test data. The AI screenshot shows the context-selection screen from a local test fixture; no model request was made. No login, sign-in integration, data collection, analytics, or external runtime dependencies are included.

## Preview

Extract the ZIP and open `index.html` in a browser. Alternatively, in the extracted folder run `python -m http.server 8080` and open `http://localhost:8080/`. No build step, dependencies, environment variables, or keys are required.

## GitHub Pages (manual)

1. Create a **separate** repository for the presentation. Do not copy or connect the main Unsolo repository.
2. Extract the archive and commit its **contents** to your chosen branch (for example `main`). Ensure `index.html`, `ru.html`, `.nojekyll`, `styles.css`, `cosmic.js` and `assets/` are at the repository root. Some file managers hide `.nojekyll`.
3. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select the branch and **/ (root)**, then save. Use the resulting HTTPS URL for the application.
4. Open the published URL on desktop and phone. Check that EN and RU both load, all screenshots open at full size, and the status reads **Preparing for closed beta** on the English page.

Paths work from both a custom domain and a project subdirectory (for example `https://<account>.github.io/<repository>/`). GitHub Pages visibility depends on the repository and plan; do not upload private project files, credentials, or personal data. This archive was prepared without publishing it.

Official instructions: [Configure the GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Кратко по-русски

Распакуй архив и открой `index.html`. Для публикации создай отдельный репозиторий и помести содержимое архива в его корень, включая скрытый файл `.nojekyll`. В **Settings → Pages** выбери **Deploy from a branch**, нужную ветку и **/ (root)**. После появления HTTPS-адреса проверь обе языковые версии и скриншоты. Исходники основного Unsolo, ключи и данные пользователей не загружай. Заявка подаётся отдельно; интеграция входа через ChatGPT ещё не работает.
