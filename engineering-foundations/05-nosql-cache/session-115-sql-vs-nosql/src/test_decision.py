import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from decision import *

def test_transactional_recommends_sql():
    choices = recommend_database(WorkloadType.TRANSACTIONAL, {"acid": True})
    assert any(c.type == "sql" for c in choices)
    assert choices[0].name == "PostgreSQL"

def test_document_recommends_mongodb():
    choices = recommend_database(WorkloadType.DOCUMENT, {"schema_flexibility": True})
    assert any(c.name == "MongoDB" for c in choices)

def test_key_value_recommends_redis():
    choices = recommend_database(WorkloadType.KEY_VALUE, {})
    assert any(c.name == "Redis" for c in choices)

def test_time_series():
    choices = recommend_database(WorkloadType.TIME_SERIES, {})
    names = [c.name for c in choices]
    assert "TimescaleDB" in names and "InfluxDB" in names

def test_search():
    choices = recommend_database(WorkloadType.SEARCH, {})
    assert any(c.name == "Elasticsearch" for c in choices)

def test_comparison_matrix():
    comp = compare_databases()
    assert comp["MongoDB"]["type"] == "nosql"
    assert comp["PostgreSQL"]["scaling"] == "vertical"
    assert comp["Redis"]["use"] == "cache/sessions"
