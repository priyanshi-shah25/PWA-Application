"use client"

import { useState } from "react"
import { Calendar, Clock, RefreshCw, Filter } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { useTranslation } from "react-i18next" 

export function DashboardHeader() {
  const { t } = useTranslation(); 
  const [dateRange, setDateRange] = useState("30d")
  const lastUpdated = new Date().toLocaleString()

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            {/* Translated Title */}
            <CardTitle className="text-3xl font-bold">{t('dashboard.title')}</CardTitle>
            <CardDescription className="text-base mt-2">
              {t('dashboard.description')}
            </CardDescription>
          </div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse"> 
            {/* rtl:space-x-reverse fixes spacing in RTL */}
            <Badge variant="outline" className="cursor-pointer">
              {/* me-1 instead of mr-1 (Margin End) */}
              <Clock className="h-3 w-3 me-1" /> 
              {t('common.live_data')}
            </Badge>
            <Button variant="outline" size="sm" className="cursor-pointer">
              <RefreshCw className="h-4 w-4 me-2" />
              {t('common.refresh')}
            </Button>
          </div>
        </div>
        
        <Separator className="my-4" />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t('common.date_range')}:</span>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-40 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d" className="cursor-pointer">{t('dashboard.ranges.7d')}</SelectItem>
                  <SelectItem value="30d" className="cursor-pointer">{t('dashboard.ranges.30d')}</SelectItem>
                  <SelectItem value="90d" className="cursor-pointer">{t('dashboard.ranges.90d')}</SelectItem>
                  <SelectItem value="1y" className="cursor-pointer">{t('dashboard.ranges.1y')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" size="sm" className="cursor-pointer">
              <Filter className="h-4 w-4 me-2" />
              {t('common.filters')}
            </Button>
          </div>
          
          <div className="text-sm text-muted-foreground">
            {t('common.last_updated')}: {lastUpdated}
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}