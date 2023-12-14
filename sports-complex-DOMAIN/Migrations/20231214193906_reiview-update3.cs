using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace sports_complex_DOMAIN.Migrations
{
    /// <inheritdoc />
    public partial class reiviewupdate3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "e315cf24-e426-4d1c-94ff-2214cbb15289", new DateTime(1993, 12, 21, 0, 0, 0, 0, DateTimeKind.Local), "d5c474c9-62f5-491e-8b3e-aa971fc15dcb" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "b93ca1b4-044b-4f83-a49d-bf0d73d66e52", new DateTime(1993, 12, 20, 0, 0, 0, 0, DateTimeKind.Local), "875ad9f1-dd48-4a81-9b7b-2c26366e2af7" });
        }
    }
}
