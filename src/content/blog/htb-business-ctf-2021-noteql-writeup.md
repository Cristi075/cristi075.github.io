---
title: HTB Business CTF 2021 - NoteQL writeup
date: '2021-07-27T20:00:00+03:00'
tags:
  - HTB_Business_CTF_2021
  - CTF
oldSlug: HTB-Business-CTF-2021-NoteQL-writeup
summary: >-
  Writeup for the NoteQL challenge from HTB's Business CTF from 2021. The
  challenge involved an unsecured GraphQL endpoint.
---

[NoteQL](https://ctftime.org/task/16673) was a challenge at the HTB Business CTF 2021 from the 'Web' category.  
After spawning the container for this challenge we got an URL that lead to a simple note-taking app.  

<img src="/assets/img/HTB_Business_CTF_2021/noteQL_http.png" alt="Note taking app" class="center-image" />

If we are taking a look at what the app is doing, we can see a series of graphQL queries being made in the background.  
For example, this one of the requests seen in BurpSuite.

<img src="/assets/img/HTB_Business_CTF_2021/noteQL_graphQL_req.png" alt="GraphQL query" class="center-image" />

And this is its response.

<img src="/assets/img/HTB_Business_CTF_2021/noteQL_graphQL_resp.png" alt="GraphQL query" class="center-image" />

This means that we could probably change the query and see other parts of the database.  
First let's try learning more about the database.

<p>

```json


{ 
    "query": "{ __schema { queryType { name, fields { name, description } } } }" 
}

```
</p>

This is an introspection query; it gives you information about the queries supported by this GraphQL instance.  
Introspection queries usually query the __schema field.  
You can learn more about GraphQL introspection by going [here](https://graphql.org/learn/introspection/) and reading the official documentation.  
Now let's see the results for that query.

<img src="/assets/img/HTB_Business_CTF_2021/noteQL_all.png" alt="GraphQL database info" class="center-image" />

Before, the application was querying 'MyNotes'. But we see that we also have 'Note', 'NotesFrom' and 'AllNotes'.  
Let's start by getting the content of 'AllNotes' since that seems to be the most comprehensive.  

<p>
```json


{
    "query":"{
        AllNotes {
            id,
            title,
            completed
        }
    }"
}

```
</p>

After sending that query we get this response.

<img src="/assets/img/HTB_Business_CTF_2021/noteQL_flag.png" alt="GraphQL query" class="center-image" />

And the flag is easily readable in there.  
I guess this was pretty easy.
