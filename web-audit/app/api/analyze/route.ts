import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import * as cheerio from 'cheerio';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });

    const html = response.data;
    const $ = cheerio.load(html);

    // SEO Analysis
    const seo = {
      title: $('title').text() || 'Missing',
      metaDescription: $('meta[name="description"]').attr('content') || 'Missing',
      h1Count: $('h1').length,
      h1Text: $('h1').first().text() || 'Missing',
      imgWithoutAlt: $('img:not([alt])').length,
      totalImages: $('img').length,
      canonicalUrl: $('link[rel="canonical"]').attr('href') || 'Missing',
    };

    // Accessibility Analysis
    const accessibility = {
      missingAltText: seo.imgWithoutAlt,
      ariaLabels: $('[aria-label]').length,
      headingStructure: {
        h1: $('h1').length,
        h2: $('h2').length,
        h3: $('h3').length,
      },
      formLabels: $('label').length,
      forms: $('form').length,
    };

    // Performance Metrics (basic)
    const performance = {
      pageSize: (html.length / 1024).toFixed(2) + ' KB',
      totalScripts: $('script').length,
      totalStylesheets: $('link[rel="stylesheet"]').length,
      externalResources: $('script[src], link[href]').length,
    };

    // Generate recommendations
    const recommendations = [];
    
    if (seo.title === 'Missing') recommendations.push('Add a page title');
    if (seo.metaDescription === 'Missing') recommendations.push('Add a meta description');
    if (seo.h1Count === 0) recommendations.push('Add an H1 heading');
    if (seo.h1Count > 1) recommendations.push('Use only one H1 heading per page');
    if (seo.imgWithoutAlt > 0) recommendations.push(`Add alt text to ${seo.imgWithoutAlt} images`);
    if (accessibility.headingStructure.h1 === 0) recommendations.push('Improve heading hierarchy');
    if (performance.totalScripts > 20) recommendations.push('Consider reducing number of scripts');

    return NextResponse.json({
      success: true,
      url,
      seo,
      accessibility,
      performance,
      recommendations,
      score: calculateScore(seo, accessibility, performance)
    });

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to analyze website' },
      { status: 500 }
    );
  }
}

function calculateScore(seo: any, accessibility: any, performance: any): number {
  let score = 100;
  
  if (seo.title === 'Missing') score -= 15;
  if (seo.metaDescription === 'Missing') score -= 10;
  if (seo.h1Count !== 1) score -= 10;
  if (seo.imgWithoutAlt > 0) score -= Math.min(20, seo.imgWithoutAlt * 2);
  if (accessibility.headingStructure.h1 === 0) score -= 10;
  if (performance.totalScripts > 20) score -= 10;
  
  return Math.max(0, score);
}