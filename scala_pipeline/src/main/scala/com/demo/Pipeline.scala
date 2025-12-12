package com.demo

import scala.io.Source

final case class CampaignRow(campaign: String, region: String, cpm: Double, clicks: Double, conversions: Double)

object Pipeline {
  def main(args: Array[String]): Unit = {
    val path = if (args.nonEmpty) args(0) else "../data/impressions.csv"
    val rows = load(path)
    val grouped = rows.groupBy(_.region).view.mapValues { entries =>
      val spend = entries.map(r => r.cpm * r.clicks / 1000).sum
      val conversions = entries.map(_.conversions).sum
      val clicks = entries.map(_.clicks).sum
      val cpa = spend / math.max(conversions, 1.0)
      (spend, clicks, cpa)
    }
    println("Region,Spend,Clicks,CPA")
    grouped.foreach { case (region, (spend, clicks, cpa)) =>
      println(s"$region,$spend,$clicks,$cpa")
    }
  }

  def load(path: String): Seq[CampaignRow] = {
    val buffered = Source.fromFile(path)
    try {
      buffered.getLines().drop(1).toSeq.collect {
        case line if line.nonEmpty =>
          val cols = line.split(',')
          CampaignRow(
            cols(0),
            cols(2),
            cols(3).toDouble,
            cols(4).toDouble,
            cols(5).toDouble
          )
      }
    } finally buffered.close()
  }
}
