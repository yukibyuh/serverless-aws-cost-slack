# Serverless AWS Cost Notifier

This project is a **serverless application** that regularly sends AWS monthly cost data to Slack using AWS Lambda, EventBridge, and Cost Explorer.

## Motivation
AWS has a built-in **Budget notification system**, but it only sends alerts **when a budget threshold is reached**.  
It does **not** provide a way to receive **regular cost updates**.  
To solve this, I built a system that posts cost information to Slack on a schedule.

## Features
- **AWS EventBridge** triggers Lambda functions on a schedule
- **AWS Lambda** retrieves monthly AWS cost data using **Cost Explorer**
- **Slack Incoming Webhook** posts the cost summary to a Slack channel
- **AWS Systems Manager Parameter Store** securely stores the Slack Webhook URL
- Fully managed with the **Serverless Framework**

## Tech Stack
- AWS Lambda
- AWS EventBridge (scheduled events)
- AWS Cost Explorer API
- AWS Systems Manager Parameter Store
- Serverless Framework (v3.40.0)
- Node.js (20.16.0)
- Webpack (v5.98.0)

# Serverless AWS Cost Notifier

このプロジェクトは **サーバーレスアプリケーション** で、AWS の月額利用料金を定期的に Slack に送信します。  
AWS Lambda、EventBridge、Cost Explorer、そして Parameter Store を活用しています。

## 作成の背景
AWS には **Budget 通知機能** が備わっていますが、これは **設定した予算を超えた時** にしか通知を送ってくれません。  
「毎月のコストを定期的に受け取りたい」というニーズには対応していません。  

そこで本プロジェクトでは、Slack に定期的にコスト情報を送信する仕組みを構築しました。

## 特徴
- **AWS EventBridge** により定期的に Lambda 関数をトリガー
- **AWS Lambda** が **Cost Explorer API** を使って月額利用料金を取得
- **Slack Incoming Webhook** を利用してコストを Slack チャンネルに送信
- **AWS Systems Manager Parameter Store** に Slack Webhook URL を安全に保存
- **Serverless Framework** により簡単にデプロイ・管理可能

## 技術スタック
- AWS Lambda
- AWS EventBridge（スケジュールイベント）
- AWS Cost Explorer API
- AWS Systems Manager Parameter Store
- Serverless Framework (v3.40.0)
- Node.js (20.16.0)
- Webpack (v5.98.0)



