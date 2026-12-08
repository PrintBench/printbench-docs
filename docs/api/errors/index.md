<script setup>
import { codes } from "./codes.mjs";
</script>

# Errors

Every error is sent as a problem document with a `code` (see [Requests & Responses](/api/conventions#errors)). Act on the `code`: it never changes meaning. Its `type` links to the code's page below.

<table>
  <thead>
    <tr><th>Code</th><th>Status</th><th>Title</th></tr>
  </thead>
  <tbody>
    <tr v-for="entry in codes" :key="entry.code">
      <td><a :href="'/api/errors/' + entry.code"><code>{{ entry.code }}</code></a></td>
      <td>{{ entry.status }}</td>
      <td>{{ entry.title }}</td>
    </tr>
  </tbody>
</table>
