using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace sports_complex_DOMAIN.Migrations
{
    /// <inheritdoc />
    public partial class FixReservationForeignKey : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Reservations_Clients_UserId",
                table: "Reservations");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "d0cdc54a-1244-4aba-9021-e00ab48cd19c", new DateTime(1993, 12, 16, 0, 0, 0, 0, DateTimeKind.Local), "e5e6d3d7-fdf8-4a96-ba86-2b91bb7b43be" });

            migrationBuilder.AddForeignKey(
                name: "FK_Reservations_Users_UserId",
                table: "Reservations",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Reservations_Users_UserId",
                table: "Reservations");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "c5876274-8295-4fff-8246-a46dd106eea9", new DateTime(1993, 12, 10, 0, 0, 0, 0, DateTimeKind.Local), "bf9d1f79-dd80-4e01-bbf2-40748f5791c7" });

            migrationBuilder.AddForeignKey(
                name: "FK_Reservations_Clients_UserId",
                table: "Reservations",
                column: "UserId",
                principalTable: "Clients",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
