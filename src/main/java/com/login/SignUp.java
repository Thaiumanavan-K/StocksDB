package com.login;

import java.io.IOException;
import java.security.MessageDigest;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class SignUp extends HttpServlet {
    private static final long serialVersionUID = 1L;

    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException {
        String username = request.getParameter("user");
        String password = request.getParameter("pass");
        String sqlusername = "root";
        String sqlpassword = "thaiuK@45";
        String sqlurl = "jdbc:mysql://localhost:3306/stocksdb";
        String SelectQuery = "select username from admin where username='" + username + "';";
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(password.getBytes());
            StringBuilder hexString = new StringBuilder();
            for (int i = 0; i < hash.length; i++) {
                String hex = Integer.toHexString(0xff & hash[i]);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            password = hexString.toString();
            String InsertQuery ="Insert into admin (username, password) values('"+username+"','"+password+"');";
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(sqlurl,sqlusername,sqlpassword);
            Statement st = con.createStatement();
            ResultSet rs = st.executeQuery(SelectQuery);
            int count =0;
            while (rs.next()) {
            	count++;
            }
            st.close();
            
            if (count > 0) {
            	response.getWriter().print("Existing");
            }
            else {
            	Statement statement = con.createStatement();
                statement.executeUpdate(InsertQuery);
                statement.close();
           	
            }                                   
            con.close();
        } catch (Exception e) {
        	response.getWriter().print(e);
        	e.printStackTrace();	        		
        }
    }

}
