package pl.gdgpw.backend;

import org.springframework.data.jpa.repository.Query;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

public class DatabaseSorted {
    private JdbcTemplate jdbcTemplate;

    public DatabaseSorted(JdbcTemplate jd) {
        this.jdbcTemplate = jd;
    }

    private String[][] sqlResultToString(String sql) {
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            int colSize = rs.getMetaData().getColumnCount();
            String[] w = new String[colSize];
            for (int i = 1; i <= colSize; i++) {
                w[i-1] = rs.getString(i);
            }
            return w;
        }).toArray(String[][]::new);
    }

    public String[][] getByTeams() {
        return getByTeams(true);
    }

    public String[][] getByTeams(boolean desc)
    {
        String sql = "SELECT *" +
                "     FROM profiles" +
                "     ORDER BY profiles.team " + (desc ? "DESC" : "ASC");
        return sqlResultToString(sql);
    }

    public String[][] getByJoinedDate() {
        return getByJoinedDate(true);
    }

    public String[][] getByJoinedDate(boolean desc)
    {
        String sql = "SELECT *" +
                "     FROM profiles" +
                "     ORDER BY profiles.join_date " + (desc ? "DESC" : "ASC");
        return sqlResultToString(sql);
    }

    public String[][] getByBadgesCount() {
        return getByBadgesCount(true);
    }
    public String[][] getByBadgesCount(boolean desc) {
        String sql = "SELECT profiles.*, COUNT(join_table.badge_id) as count" +
                "     FROM profiles" +
                "     LEFT JOIN join_table ON profiles.id = join_table.profile_id" +
                "     GROUP BY profiles.id" +
                "     ORDER BY count " + (desc ? "DESC" : "ASC");
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            int colSize = rs.getMetaData().getColumnCount();
            String[] w = new String[colSize-1]; // nie chcemy ostatniego
            for (int i = 1; i < colSize; i++) {
                w[i-1] = rs.getString(i);
            }
            return w;
        }).toArray(String[][]::new);
    }
}
