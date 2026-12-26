import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from performance_fixes import *

def test_calculate_cls():
    shifts = [
        LayoutShift(value=0.1, had_recent_input=False),
        LayoutShift(value=0.2, had_recent_input=False),
        LayoutShift(value=0.5, had_recent_input=True),  # ignored
    ]
    cls = CLSAnalyzer.calculate_cls(shifts)
    assert cls == pytest.approx(0.3)

def test_identify_shift_causes_image():
    html = '<img src="photo.jpg">'
    issues = CLSAnalyzer.identify_shift_causes(html)
    assert any(i["type"] == "image_no_dimensions" for i in issues)

def test_identify_shift_causes_image_with_dims():
    html = '<img src="photo.jpg" width="800" height="600">'
    issues = CLSAnalyzer.identify_shift_causes(html)
    assert not any(i["type"] == "image_no_dimensions" for i in issues)

def test_identify_shift_causes_iframe():
    html = '<iframe src="video.com/embed"></iframe>'
    issues = CLSAnalyzer.identify_shift_causes(html)
    assert any(i["type"] == "iframe_no_dimensions" for i in issues)

def test_identify_shift_causes_ad():
    html = '<div class="ad-container"></div>'
    issues = CLSAnalyzer.identify_shift_causes(html)
    assert any(i["type"] == "ad_no_reserved_space" for i in issues)

def test_identify_shift_causes_font():
    html = '@font-face { font-family: "MyFont"; src: url(font.woff2); }'
    issues = CLSAnalyzer.identify_shift_causes(html)
    assert any(i["type"] == "font_no_display" for i in issues)

def test_cls_analyzer_full():
    html = '<img src="photo.jpg"><iframe src="video.com"></iframe>'
    result = CLSAnalyzer.analyze(html, cls_value=0.3)
    assert result["cls_rating"] == "poor"
    assert result["issues_found"] >= 2
    assert len(result["fixes"]) >= 2

def test_inp_analyzer_interactions():
    events = [
        InteractionEvent(type="click", timestamp=0, processing_time=50, presentation_delay=30, input_delay=20),
        InteractionEvent(type="click", timestamp=1, processing_time=100, presentation_delay=50, input_delay=30),
        InteractionEvent(type="keydown", timestamp=2, processing_time=200, presentation_delay=100, input_delay=50),
    ]
    result = INPAnalyzer.analyze_interactions(events)
    assert result["inp"] > 0
    assert result["rating"] in ["good", "needs_improvement", "poor"]
    assert result["total_interactions"] == 3

def test_inp_analyzer_causes():
    js = '''
    for (let i = 0; i < 10000; i++) {
        document.getElementById('item').appendChild(document.createElement('div'));
    }
    window.addEventListener('scroll', () => {
        console.log('scrolled');
    });
    '''
    result = INPAnalyzer.analyze(js)
    assert result["issues_found"] > 0
    types = [i["type"] for i in result["issues"]]
    assert "long_loop" in types or "dom_manipulation" in types or "unthrottled_events" in types

def test_inp_analyzer_with_interactions():
    js = "console.log('hello');"
    events = [
        InteractionEvent(type="click", timestamp=0, processing_time=50, presentation_delay=30, input_delay=20),
    ]
    result = INPAnalyzer.analyze(js, interactions=events)
    assert "interaction_analysis" in result
    assert result["interaction_analysis"]["total_interactions"] == 1
