# Rule: Mandatory Pre-Feature Skill Discovery

## Trigger: Before starting any new feature phase or technical implementation

1. **Check find-skills First**:
   Before initiating work on any new feature, architecture layer, integration, or refactor, the agent MUST run:
   ```bash
   npx skills find "<topic or technology>"
   ```
   to see if a specialized, high-install, vetted skill exists on `skills.sh`.

2. **Evaluate & Install**:
   If a relevant specialized skill exists with proven community trust (1K+ installs or official maintainer), install it to the workspace using:
   ```bash
   npx skills add <package> -y
   ```

3. **Adherence**:
   Leverage the discovered rules, patterns, and best practices directly in the implementation.
