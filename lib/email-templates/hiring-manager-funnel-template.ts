/**
 * Hiring Manager Funnel Email Template
 * 
 * HTML email template for weekly hiring manager funnel reports.
 * Includes demo request and booking funnel metrics.
 */

import { FunnelMetrics } from '@/lib/funnel';
import { BRANDING } from '@/lib/constants';

interface HiringManagerFunnelTemplateData {
  metrics: FunnelMetrics;
  date: string;
}

/**
 * Generate hiring manager funnel email HTML
 */
export function generateHiringManagerFunnelEmail(
  data: HiringManagerFunnelTemplateData
): string {
  const { metrics, date } = data;

  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; background: #fbf8f2; color: #0b2b2c; padding: 40px 20px; margin: 0; }
    .container { max-width: 900px; margin: 0 auto; background: #fbf8f2; border-radius: 20px; overflow: hidden; }
    .header { background: #fbf8f2; padding: 40px; text-align: center; border-bottom: 1px solid #d5dad5; }
    .logo { max-width: 200px; height: auto; margin-bottom: 20px; }
    .header h1 { margin: 0; color: #0b2b2c; font-size: 32px; font-weight: 800; }
    .header .subtitle { margin: 12px 0 0 0; color: #0e4a4b; font-size: 18px; font-weight: 600; }
    .header p { margin: 8px 0 0 0; color: #4d6263; font-size: 16px; }
    .content { padding: 40px; }
    .funnel { margin-bottom: 60px; background: #ffffff; border-radius: 16px; padding: 30px; border: 1px solid #d5dad5; }
    .funnel-header { margin-bottom: 30px; text-align: center; }
    .funnel h2 { color: #0b2b2c; font-size: 28px; margin: 0 0 8px 0; }
    .funnel-description { color: #4d6263; font-size: 15px; margin: 0; }
    .summary-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 40px; }
    .summary-card { background: #ffffff; border: 2px solid #d5dad5; border-radius: 12px; padding: 20px; text-align: center; }
    .summary-label { font-size: 12px; color: #4d6263; margin-bottom: 10px; font-weight: 600; }
    .summary-value { font-size: 48px; font-weight: 900; color: #0e4a4b; line-height: 1; }
    .summary-subtext { font-size: 13px; color: #4d6263; margin-top: 8px; }
    .stage-row { display: flex; align-items: center; margin-bottom: 20px; gap: 15px; }
    .stage-number { flex-shrink: 0; width: 40px; height: 40px; background: #ff7a4d; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #0b2b2c; font-weight: 900; font-size: 18px; }
    .stage-content { flex: 1; background: #fbf8f2; border: 1px solid #d5dad5; border-radius: 12px; padding: 20px; }
    .stage-title-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
    .stage-title { font-size: 18px; font-weight: 700; color: #0b2b2c; }
    .stage-count { font-size: 32px; font-weight: 900; color: #0e4a4b; }
    .progress-bar-container { background: #e3e6e1; height: 12px; border-radius: 6px; overflow: hidden; margin-bottom: 10px; }
    .progress-bar { height: 100%; background: #ff7a4d; border-radius: 6px; }
    .stage-stats { display: flex; justify-content: space-between; font-size: 13px; color: #4d6263; }
    .drop-off-text { color: #b3261e; font-weight: 700; }
    .footer { text-align: center; padding: 40px; color: #4d6263; font-size: 12px; border-top: 1px solid #d5dad5; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <img src="${BRANDING.LOGO_URL}" alt="RecXchange Logo" class="logo" />
      <h1>Weekly Funnel Report</h1>
      <div class="subtitle">🎯 Hiring Manager Funnel</div>
      <p>${date}</p>
    </div>

    <div class="content">
      ${generateFunnelSection(metrics)}
    </div>

    <div class="footer">
      <p>RecXchange Analytics &bull; Automated Weekly Report</p>
      <p style="margin-top: 10px;">
        <a href="https://recxchange.io" style="color: #0e4a4b; text-decoration: none;">recxchange.io</a>
      </p>
    </div>
  </div>
</body>
</html>
  `;
}

function generateFunnelSection(metrics: FunnelMetrics): string {
  const stagesHtml = metrics.stages
    .map(
      (stage, index) => `
    <div class="stage-row">
      <div class="stage-number">${index + 1}</div>
      <div class="stage-content">
        <div class="stage-title-row">
          <div class="stage-title">${stage.description}</div>
          <div class="stage-count">${stage.count}</div>
        </div>
        <div class="progress-bar-container">
          <div class="progress-bar" style="width: ${stage.percentage}%"></div>
        </div>
        <div class="stage-stats">
          <span>${stage.percentage.toFixed(1)}% of total</span>
          ${stage.dropOffPercentage > 0 ? `<span class="drop-off-text">${stage.dropOffPercentage.toFixed(1)}% drop-off</span>` : ''}
        </div>
      </div>
    </div>
  `
    )
    .join('');

  return `
    <div class="funnel">
      <div class="funnel-header">
        <h2>💼 Hiring Manager Booking Funnel</h2>
        <p class="funnel-description">Demo request to booking completion</p>
      </div>

      <div class="summary-grid">
        <div class="summary-card">
          <div class="summary-label">Total Visitors</div>
          <div class="summary-value">${metrics.totalUsers}</div>
          <div class="summary-subtext">Unique managers</div>
        </div>
        <div class="summary-card">
          <div class="summary-label">Bookings</div>
          <div class="summary-value">${metrics.stages[metrics.stages.length - 1].count}</div>
          <div class="summary-subtext">Demos scheduled</div>
        </div>
        <div class="summary-card">
          <div class="summary-label">Conversion Rate</div>
          <div class="summary-value">${metrics.conversionRate.toFixed(1)}%</div>
          <div class="summary-subtext">Overall funnel</div>
        </div>
      </div>

      ${stagesHtml}
    </div>
  `;
}
