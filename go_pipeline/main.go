package main

import (
    "encoding/csv"
    "fmt"
    "log"
    "math"
    "os"
    "path/filepath"
    "strconv"
)

type CampaignStats struct {
    Spend float64
    Clicks float64
    Conversions float64
}

func main() {
    dataPath := filepath.Join("..", "data", "impressions.csv")
    if len(os.Args) > 1 {
        dataPath = os.Args[1]
    }

    file, err := os.Open(dataPath)
    if err != nil {
        log.Fatalf("open csv: %v", err)
    }
    defer file.Close()

    reader := csv.NewReader(file)
    rows, err := reader.ReadAll()
    if err != nil {
        log.Fatalf("read csv: %v", err)
    }
    if len(rows) <= 1 {
        log.Fatal("csv missing rows")
    }

    stats := map[string]*CampaignStats{}
    for i, row := range rows {
        if i == 0 {
            continue
        }
        campaign := row[0]
        cpm, _ := strconv.ParseFloat(row[3], 64)
        clicks, _ := strconv.ParseFloat(row[4], 64)
        conversions, _ := strconv.ParseFloat(row[5], 64)
        spend := cpm * clicks / 1000
        if stats[campaign] == nil {
            stats[campaign] = &CampaignStats{}
        }
        stats[campaign].Spend += spend
        stats[campaign].Clicks += clicks
        stats[campaign].Conversions += conversions
    }

    fmt.Println("Campaign,Spend,CTR,CPA")
    for campaign, s := range stats {
        ctr := s.Clicks / math.Max(s.Spend, 1)
        cpa := s.Spend / math.Max(s.Conversions, 1)
        fmt.Printf("%s,%.2f,%.3f,%.2f\n", campaign, s.Spend, ctr, cpa)
    }
}
