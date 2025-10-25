/**
 * Title: Test - Landsat (v1)
 * Author: Ali Sadeghi
 * Date: 2025-10-25
 * GEE Share Link: https://code.earthengine.google.com/*******
 * Datasets: LANDSAT/LC08/C02/T1_L2, ...
 * Purpose: A file for test its working.
 * HowTo: Copy into GEE Code Editor or open the Share Link. Edit ROI/date lines.
 * Notes: Masking clouds improved in v2.
 */

// === مثال بسیار کوتاه (ROI + Temporal filter) ===
var roi = ee.Geometry.Rectangle([51.1, 35.5, 51.7, 35.9]);
var collection = ee.ImageCollection('LANDSAT/LC08/C02/T1_L2')
  .filterBounds(roi)
  .filterDate('2022-06-01', '2022-09-30');

