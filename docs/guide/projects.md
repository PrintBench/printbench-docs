# Projects

A **project** (`/projects`) keeps everything for one piece of work together: the models, the requests in the queue, the prints that came off the plate, and the filament it takes. Use one for anything bigger than a single print, such as a costume, an order for a market stall or a new desk.

![The Projects page: each project with its status, how many requests are printed and when it is due](/images/guide/projects.png)

Everyone signed in can see projects. Creating and changing them needs the **member** role.

::: tip Project or collection?
A [collection](/guide/organising#collections) groups models that belong together and has no end. A project is work you finish, so it also has a status, a due date, requests, prints and filament.
:::

## Create a project

1. Open **Projects** in the sidebar and choose **New project**.
2. Give it a **name**. **Notes** and a **due** date are optional.
3. Choose **Create project**. Its page opens, ready to fill.

The **status** is _Active_, _On hold_ or _Done_. You set it yourself: PrintBench does not finish a project for you when its last request is printed. A project that is done is no longer offered when you file models and requests, and is never shown as overdue.

## What is in a project

![A project page: requests printed, prints, filament used and time printing, then its models](/images/guide/project.png)

The numbers at the top cover everything in the project. Filament, cost and time count finished prints, including failed ones, and leave out prints still running. Cancelled requests are not counted.

| Section       | How things get there                                                                                                               |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Models**    | **Add models** searches your library. You can also use **Projects** in the header of a [model page](/guide/models).                |
| **Requests**  | **New request** adds each copy to the [queue](/guide/print-queue) and the project. **Add from the queue** picks existing requests. |
| **Prints**    | A request in the project files its print here when it is marked printed or failed. **Add prints** picks any others.                |
| **Materials** | Filament you plan to use, and any spool the project's prints used.                                                                 |

A model or a filament can be in as many projects as you like. A request or a print belongs to one project at a time, so nothing is counted twice. **Add from the queue** and **Add prints** therefore list only those that are not in a project yet.

To move a request to another project, or take it out, edit the request and change **Project**. The print it logged moves with it, unless you have since filed that print somewhere else. For models, prints and planned filament, use the **✕** button.

![The Projects menu on a model page](/images/guide/model-projects.png)

## Plan filament

Under **Materials**, choose a filament from your [filament library](/guide/filaments), enter how many grams you expect to need, and select **Add filament**. You can leave the amount empty and fill it in later.

![Materials: what was planned, what has been used and what is left on your spools](/images/guide/project-materials.png)

Each filament shows what the project's prints have used, what you planned, and what is left on all your spools of it. **Not enough left** means the rest of the plan needs more than that.

- Used filament comes from prints that recorded [which spool they used](/guide/filaments#log-prints-with-spools). A print with only a weight typed in counts towards the total at the top, but not towards a filament here.
- Planning does not reserve filament or change your stock. Two projects can plan the same spool.
- Spools of the same brand, name, material and colour count as one filament.

## Delete a project

**Delete** removes only the grouping. The models, requests, prints and filament all stay where they are.
