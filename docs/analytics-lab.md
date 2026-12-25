# Analytics Lab: phase 2

## Purpose

A shared e-commerce analytics system demonstrating end-to-end engineering with generated sample data, rather than unrelated dashboards.

## Target architecture

Python seeded generation → DuckDB raw tables → dbt staging, intermediate models and marts → governed metric definitions → Streamlit / Plotly.

## Planned grains

- customers: one customer
- products: one SKU
- orders: one order
- order_items: one line item
- payments: one payment operation
- events: one product event
- campaign_daily: one campaign, channel and day

Build incremental transformations only where meaningful, with a documented unique key and late-arriving record handling. Validate relationships, uniqueness, not-null, accepted values, and reconciliation. Add model documentation, recorded dbt test runs, and reproducibility checks. Do not present synthetic monitoring metrics as real execution history.

## Pages

Executive overview; product and customer analytics; finance and payment reconciliation; marketing acquisition; data quality and observability.

Use a single multi-page Streamlit app hosted on Streamlit Community Cloud. The portfolio should show fast static previews and open the live app on request. The real publicly accessible Streamlit URL is not known yet; don't add a broken or guessed link.

## Acceptance criteria

Deterministic generated data; consistent KPI calculations; reproducible build and tests; dashboard filters operate on the shared marts; actual execution results for observability; plainly labeled synthetic data; review before public deployment.
