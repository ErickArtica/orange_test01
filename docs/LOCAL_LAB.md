# Local OrangeHRM lab

The lab runs the official OrangeHRM Starter 5.9.1 image with MariaDB 10.11.20. Docker Compose publishes only the web UI on `127.0.0.1`. The database and application configuration use named volumes so an ordinary stop retains the installation.

## Start and install

1. Start Docker Desktop or Docker Engine with the Compose plugin. From the repository, set a new database password in your shell. For example, use `$env:ORANGEHRM_DB_PASSWORD = [guid]::NewGuid().ToString('N')` in PowerShell. On Bash, use `export ORANGEHRM_DB_PASSWORD` after setting the variable to a value from your password manager.
2. Run `docker compose -p orangeqa-lab -f compose.qa.yml up -d`.
3. Open `http://127.0.0.1:18765/` and follow the OrangeHRM installer. Select a new database, use host `db`, port `3306`, database name `orangeqa`, privileged user `root`, and the database password you set. The wizard can create a dedicated application database user. Use English and enter a fictional organization and administrator. Leave registration unchecked.
4. The login page should be reachable at `http://127.0.0.1:18765/web/index.php/auth/login`. Set `ORANGEHRM_TARGET=local`, `ORANGEHRM_USERNAME`, and `ORANGEHRM_PASSWORD` in the test shell as described in the [README](../README.md#run-the-local-lab). Execute `npm test`.

You can also initialize the same image with its interactive CLI using the command below. Use the same database and administrator inputs when prompted.

```bash
docker compose -p orangeqa-lab -f compose.qa.yml exec --user www-data web php installer/console install:on-new-database --baseUrl=http://127.0.0.1:18765/web/index.php
```

To use another port, set `ORANGEHRM_LAB_PORT` before starting Compose and use that port in `ORANGEHRM_BASE_URL` when running tests. Stop the lab with `docker compose -p orangeqa-lab -f compose.qa.yml stop`. Keep the same database password when bringing an initialized lab back up, since MariaDB reads it when first creating the database.

OrangeHRM defines the lab installation procedure and Docker image. [OrangeHRM Starter installation guide](https://starterhelp.orangehrm.com/hc/en-us/articles/12109282607388-Installing-OrangeHRM-Starter) · [Official Docker image](https://hub.docker.com/r/orangehrm/orangehrm)
