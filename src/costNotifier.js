/*
この関数は AWS Lambda の handler です。
Slack の Webhook URL を環境変数から取得し、
Slack にメッセージを送信します。
*/
import {IncomingWebhook} from '@slack/webhook'
import moment from 'moment'
import AWS from 'aws-sdk'

export async function handler(event, context) {
    const now = moment()//現在の日付を取得
    const start = now.format('YYYY-MM-01')        //今月の始まりと終わりを指定
    const end = now.add(1, 'months').format('YYYY-MM-01')

    const ce = new AWS.CostExplorer({region: 'us-east-1'})//コストをAWS Consoleからimport
    //コストの表示の仕方をしてい
    const params = {
        TimePeriod: {
            Start: start,
            End: end
        },
        Granularity: 'MONTHLY',
        Metrics: ['UnblendedCost']
    }
    const costAndUsage = await ce.getCostAndUsage(params).promise()

    const usdCost = costAndUsage.ResultsByTime[0].Total.UnblendedCost.Amount

    const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL //環境変数 SLACK_WEBHOOK_URL を読み込んでいる。
    const slackWebhook = new IncomingWebhook(slackWebhookUrl)
    await slackWebhook.send(`AWS Cost this month:$ ${usdCost}`)
}