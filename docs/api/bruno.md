# Bruno Collection

[Bruno](https://www.usebruno.com) is a free, open source app for trying out APIs. The [PrintBench collection](https://github.com/PrintBench/printbench-bruno) gives it every endpoint, with a description, the scope it needs and an example body, so you can explore the API without writing any code.

## Setting up

1. Install Bruno, then open [Fetch in Bruno](https://fetch.usebruno.com?url=https%3A%2F%2Fgithub.com%2FPrintBench%2Fprintbench-bruno.git) to download the collection. You can also clone the repository yourself and choose **Open collection**.
2. Choose the **My PrintBench** environment and set `baseUrl` to the address of your instance, such as `https://printbench.example.com`, with no slash at the end.
3. [Make a token](/api/tokens#making-a-token), starting with the **Read only** preset, and paste it into `token`. It is a secret variable, so Bruno keeps its value out of the collection's files.
4. Send **Identity → The user and token making this request**. The answer says who you are and what the token may do.

To pull updates without conflicts, copy the environment, fill in the copy and leave the original as it is.

## Before you send

::: warning
Requests act on your real library, as you. Read the body before sending anything that is not a `GET`.
:::

- **Fill in the path parameters.** `id` and `publicId` come from the matching list request, such as **Models → List models**. Ids in example bodies are made up, so replace those too.
- **Optional query parameters are switched off.** Tick the ones you want.
- **Uploads need another tool.** Bruno can get the upload ticket, but the file itself goes over tus: see [Uploads & Imports](/api/uploads).

## Versions

The collection is updated after each PrintBench release and describes the latest one. On an older instance, a newer endpoint answers `404`. For the endpoints your own instance has, import its OpenAPI document into Bruno instead: `/api/v1/openapi.json`.
