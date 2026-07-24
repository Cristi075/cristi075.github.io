---
title: HTB Business CTF 2025 - Vault writeup
date: '2025-05-25T00:00:00+03:00'
tags:
  - HTB_Business_CTF_2025
  - CTF
  - Cloud
  - AWS
  - AWS_S3
  - path_traversal
oldSlug: HTB-Business-CTF-2025-Vault
summary: >-
  Writeup for the Vault challenge from HTB's Business CTF 2025. This challenge
  involved exploiting a misconfigured application using s3
---


Vault was a challenge at the HTB Business CTF 2025 (or Global Cyber Skills Benchmark CTF 2025) from the 'Cloud' category.  
We got a public URL for this challenge: http://volnaya-vault-static-website.s3-website.eu-north-1.amazonaws.com/

As expected, there was a web app running on that URL. The app was displaying some files and allowing users to download them.  
<img src="/assets/img/HTB_Business_CTF_2025/vault/vault_01.png" alt="The main webpage" class="center-image" />

The web app loads a list of files from http://volnaya-vault-lb-69672775.eu-north-1.elb.amazonaws.com/api/files.
When downloading files, the app will make calls to http://volnaya-vault-lb-69672775.eu-north-1.elb.amazonaws.com/api/download.  

<img src="/assets/img/HTB_Business_CTF_2025/vault/vault_02.png" alt="Request to the API" class="center-image" />

I would assume the files are stored inside an s3 bucket. However, the API URL doesn't look like an usual s3 bucket.
This might be because it is load-balanced? (elb = elastic load balancer). I don't know, I haven't really worked with this before.  

But if I take a look at the download request, I can see that the URL starts with https://volnaya-vault.s3.eu-north-1.amazonaws.com/vault/public/  
So 'volnaya-vault' is the bucket's name.

<img src="/assets/img/HTB_Business_CTF_2025/vault/vault_03.png" alt="Download link" class="center-image" />

Now that we have a bucket name, let's try using aws s3 cli to see what files are there.

<img src="/assets/img/HTB_Business_CTF_2025/vault/vault_04.png" alt="Using aws-cli to enumerate s3" class="center-image" />

There are two files in the 'private' folder that are not visible in the web app (or the API called by the app).  
Obviously, the first thing I attempted was downloading files from that s3 bucket.

<img src="/assets/img/HTB_Business_CTF_2025/vault/vault_05.png" alt="Attempting to copy data from s3" class="center-image" />

But that failed. Now we either have to find some form of AWS credentials (I used some random valid creds I had for this) or some other way of accessing those files from the 'private' folder.  

When looking at the download URL again, I noticed that the URL contains some credentials (the security token was the most visible for me).  
This is called a [pre-signed URL](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) and it is used to allow public users to download documents stored in S3.  

The web application is probably using a token to generate signed URLs that allow unauthenticated users to download the files.  
I wanted to check if I can trick the API into giving me files from the private folder instead of the files from the public folder that I can see.  
The most obvious option here would be a path traversal attack. Instead of a filename from the public folder, I used '../private/<filename_from_private_folder>'.  

<img src="/assets/img/HTB_Business_CTF_2025/vault/vault_06.png" alt="Attempting path traversal " class="center-image" />

It looks like path traversal works. I am now able to download both those documents from S3.   

After downloading both of those files, there's nothing interesting in the PDF but it looks like the .docx file contains the flag for this challenge.

<img src="/assets/img/HTB_Business_CTF_2025/vault/vault_07.png" alt="Finding the flag inside a document" class="center-image" />
