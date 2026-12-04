Hi, we are building a live analystics dashboard to answer wuestions about sales on a shopify store, to help owners get answers for their sales questions in form of data charts. You ll start a next.js project for it and write a metric function that normalizes date range in plain english to actual dates. The rulesets are in the Readme.md and they state:
for last week, exclude today and calculate data over past 7 days starting yesterday..
for this month, start from last occurance of 1st date till today and calculate..
returns in a range are those whose return date falls in last week.
Store Order History, May to October 2025
this is the dataset you ll be working on to get results, put this at dataset.csv in the project repo, also use typescript for pages and components in the repo
It shuld return one function per metric, taking start and end date as args, a readme filled and everything pushed to github alongside with proper commit messages and stuff