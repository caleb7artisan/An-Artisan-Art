# An-Artisan-Art

<img src="data/images/靴磨きの少年.jpg" width="200">

**Prayer**

“My Lord, LEAD ME to the highest through making a simple application !!”

## Overview

★XやNoteに投稿した詩や俳句や短歌などの文学作品を、小さな美術館に展示する。

## Background

- Xだと、投稿した作品に付く**いいねの数**が少なくて凹んでしまう。
- 何かの公募に応募しても、自作品の良さを**評価**してもらえない。
- Xでは、新しい投稿が次々と表示され、**過去の作品が埋もれ**てしまう。
- Noteにしても、全体を見回して**一望**できるような作りにはなっていない。

## Origin of Site-Name

◎Xのアカウントの**ユーザー名**(@の後ろの部分)が「artisan」であることに端を発し、それに**不定冠詞**を付けると「An」になる、ということから「あぁ、Aが続くな」と思い至り、そこからAを3つ続けると**トリプルA**になって面白いと考えて、Aから始まる英単語で、文学作品を収めるサイトに相応しいものを探した結果、「An Artisan Art」と相成った。

●フィンランドの建築家**Alvar Aalto**にも音感を寄せている。

## Philosophy

- AIのブラックボックスを良しとしない。
- 手元にある環境とツールで、一から自分でコードを書いて作っていくことに意義がある。



## Technologies

| Tools | Roles |
|---|---|
| Git / GitHub | ソースコードと変更履歴の管理 |
| VSCode | コードの編集 |
| HTML | ページの構造（場所取りと部屋の確保） |
| CSS | デザインとレイアウト（装飾） |
| JavaScript | 動きや機能を加える |
| PowerShell | ファイル操作やコマンドの実行 |
| Python | サーバー側の処理 |
| JSON | データの保存 |
| SQLite | データベース（これについては、いづれ追々& |

## Development Roadmap

1. README Basic Concept\
  ・プロジェクト「An Artisan Art」の背景、哲学、機能など
2. Designing Work Data\
  ・文学作品をどのような項目で管理し、JSONにどう記録、保存するか

| 項目 | 内容 |
|---|---|
| id | 作品を識別する番号 |
| title | 作品名 |
| genre | 詩・俳句・短歌の区分 |
| body | 作品そのもの |
| poetic-note | 詩心・制作の背景 |
| keywords | キーワード |
| published-at | 投降日 |
| source | X・Noteなどの出典 |

- ①JSONの基本構造を理解する
- ②作品の情報を一つ記録してみる
- ③Pythonで読み込んでみる
- ④JavaScriptで表示するための仕組みを考える

3. Screen Layout\
  ・入口⇒展示室⇒各作品のエトセトラなどを形にする
4. Display & Control by JavaScript\
  ・JSONの作品データを読み込み、画面に表示する
5. Server-Side Processing with Python\
  ・作品の登録、編集、削除の操作を実装する
6. Migration to SQLite & Extensions\
  ・データベース化し、管理機能を整える
 
## Working with Git in PowerShell

### 作業開始時(cdで該当のフォルダに移動してから)

git pull\
git status

### 作業終了時(cdで該当のフォルダに移動してから)

git status
git add .（現在のフォルダ以下の変更をまとめてステージング）\
（git add works.json ⇒ works.jsonだけをステージング）\
git commit -m "〇〇(コミットメッセージ)"\
git push

## The Process: Staging ⇒ Commit ⇒ Synchronizing Changes

1. ソース管理をクリックする。
2. 「変更」の横にある「+」をクリックし、「ステージング」をクリック
3. コミットメッセージを欄に入力し、コミットをクリック
4. 「変更の同期」をクリック


