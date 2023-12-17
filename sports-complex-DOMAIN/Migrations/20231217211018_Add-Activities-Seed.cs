using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace sports_complex_DOMAIN.Migrations
{
    /// <inheritdoc />
    public partial class AddActivitiesSeed : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Active",
                table: "RoomActivities");

            migrationBuilder.InsertData(
                table: "Activities",
                columns: new[] { "Id", "Description", "Name", "RecommendedClients" },
                values: new object[,]
                {
                    { 1, "Football fields with various sizes. The minimum size is 30m long and 15m wide.", "Football", 6 },
                    { 2, "Volleyball - a team sport in which two teams of six players are separated by a net. Each team tries to score points by grounding a ball on the other team's court under organized rules.", "Volleyball", 6 },
                    { 3, "Basketball court with 5 players on each team.", "Basketball 5x5", 10 },
                    { 4, "Basketball, but with 3 players on each team.", "Basketball 3x3", 6 },
                    { 5, "Tennis court with 2 players on each team. Can also be 1 by 1.", "Tennis", 2 },
                    { 6, "A great place to do some exercises. Equipment is available.", "Gym", 1 },
                    { 7, "Yoga room. Equipment is available, including yoga mats.", "Yoga", 1 },
                    { 8, "A great place to swim. The minimum depth is 1.5m and the maximum depth is 2m.", "Swimming Pool Small", 1 },
                    { 9, "A great place to swim. The minimum depth is 2m and the maximum depth is 3m.", "Swimming Pool Big", 1 },
                    { 10, "A great place to play table games. The room is at least 10m long and 10m wide.", "Table Games", 1 },
                    { 11, "A great place to play computer games or do e-sports. Low ping is guaranteed.", "Computer Games", 1 }
                });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "d79a1049-3e93-42b4-b622-31588b66522d", new DateTime(1993, 12, 24, 0, 0, 0, 0, DateTimeKind.Local), "6eead904-6988-4cb7-9671-2c0a06de0ea7" });

            migrationBuilder.CreateIndex(
                name: "IX_Reviews_RoomId",
                table: "Reviews",
                column: "RoomId");

            migrationBuilder.AddForeignKey(
                name: "FK_Reviews_Rooms_RoomId",
                table: "Reviews",
                column: "RoomId",
                principalTable: "Rooms",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Reviews_Rooms_RoomId",
                table: "Reviews");

            migrationBuilder.DropIndex(
                name: "IX_Reviews_RoomId",
                table: "Reviews");

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.AddColumn<string>(
                name: "Active",
                table: "RoomActivities",
                type: "TEXT",
                nullable: false,
                defaultValue: "");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "5ae4c5c8-a740-471a-aa7d-1fcdec7d9c35", new DateTime(1993, 12, 21, 0, 0, 0, 0, DateTimeKind.Local), "e6b3270b-5fee-4285-8326-5195d3c3932f" });
        }
    }
}
